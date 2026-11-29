import express from "express";
import path from "path";
import dotenv from "dotenv";
import http from "http";
import { WebSocketServer } from "ws";
import { Modality } from "@google/genai";
import url from "url";

// Load environment variables from .env (if present; Docker & Render supply env vars directly)
dotenv.config();

import transcriptRoutes from "./src/backend/routes/transcriptRoutes.ts";
import emrRoutes from "./src/backend/routes/emrRoutes.ts";
import patientRoutes from "./src/backend/routes/patientRoutes.ts";
import patientPortalRoutes from "./src/backend/routes/patientPortalRoutes.ts";
import authRoutes from "./src/backend/routes/authRoutes.ts";
import { getDatabaseConnection, isUsingLocalFallback } from "./src/backend/db/mysql";
import { UserModel } from "./src/backend/models/UserModel.ts";
import { createGeminiClient, getServerGeminiApiKey, isGeminiConfigured } from "./src/backend/services/PrescriptionService.ts";

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || "3000", 10);

  app.use(express.json());
  // Initialize MySQL connection and users table
  await getDatabaseConnection();
  await UserModel.ensureUsersTable();

  // Mount Authentication API routes (JWT Auth, login, register, refresh, logout, me)
  app.use("/api/auth", authRoutes);

  // Mount consultation transcripts API routes
  app.use("/api/transcripts", transcriptRoutes);

  // Mount structured Electronic Medical Records API routes
  app.use("/api/emr", emrRoutes);

  // Mount Patient Management API routes
  app.use("/api/patients", patientRoutes);

  // Mount Patient Portal API routes
  app.use("/api/patient", patientPortalRoutes);

  // Health check endpoint (used by Docker Compose & Render)
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "Clinora AI",
      database: isUsingLocalFallback() ? "local_fallback" : "mysql",
      aiConfigured: isGeminiConfigured()
    });
  });

  // Return JSON 404 for unknown API routes before SPA fallback
  app.use("/api", (req, res) => {
    res.status(404).json({
      success: false,
      error: "Not Found",
      message: `API endpoint ${req.method} ${req.originalUrl} not found.`
    });
  });

  // Vite middleware for development or serving built assets in production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Create HTTP server to wrap express app
  const server = http.createServer(app);

  // Initialize WebSocket server for selective proxying
  const wss = new WebSocketServer({ noServer: true });

  wss.on("connection", async (ws, request) => {
    console.log("WebSocket connection established for Gemini Live Proxy");

    // Parse query parameters to determine model
    const reqUrl = url.parse(request.url || "", true);
    const defaultLiveModel = process.env.GEMINI_LIVE_MODEL || "gemini-3.8-live";
    const selectedModel = (reqUrl.query.model as string) || defaultLiveModel;

    const apiKey = getServerGeminiApiKey();

    let session: any = null;
    let isClosed = false;
    let hasSentConnected = false;
    let hasSentError = false;

    const sendError = (msg: string, code?: string) => {
      if (hasSentError) return;
      hasSentError = true;
      try {
        if (ws.readyState === 1) {
          ws.send(JSON.stringify({ error: msg, ...(code ? { code } : {}) }));
          setTimeout(() => {
            try { ws.close(); } catch (e) {}
          }, 300);
        }
      } catch (e) {
        console.error("Error sending error message on WS:", e);
      }
    };

    if (!apiKey) {
      sendError(
        "AI voice transcription is unavailable because GEMINI_API_KEY is not configured on the server. You can still type consultation notes manually.",
        "AI_KEY_MISSING"
      );
      return;
    }

    ws.on("close", () => {
      console.log("Client WebSocket closed");
      isClosed = true;
      if (session) {
        try {
          session.close();
        } catch (e) {
          console.warn("Error closing Gemini live session:", e);
        }
        session = null;
      }
    });

    ws.on("error", (err) => {
      console.error("Client WebSocket error:", err);
      isClosed = true;
      if (session) {
        try {
          session.close();
        } catch (e) {
          console.warn("Error closing Gemini live session on client error:", e);
        }
        session = null;
      }
    });

    ws.on("message", (data) => {
      if (isClosed || !session) return;
      try {
        const parsed = JSON.parse(data.toString());
        if (parsed.audio) {
          session.sendRealtimeInput({
            audio: {
              data: parsed.audio,
              mimeType: "audio/pcm;rate=16000",
            }
          });
        }
      } catch (e) {
        console.error("Error sending real-time input to Gemini:", e);
      }
    });

    const ai = createGeminiClient(apiKey);

    const isTranscribeLiveModel = selectedModel.includes("transcribe-live");
    const liveConfig: any = isTranscribeLiveModel
      ? {
          responseModalities: [Modality.TEXT],
          inputAudioTranscription: {
            languageCodes: [],
          },
        }
      : {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          systemInstruction:
            "You are a silent clinical transcription assistant. Do not converse, answer questions, or comment — any spoken reply you generate is discarded and never played to the user.",
        };

    try {
      session = await ai.live.connect({
        model: selectedModel,
        config: liveConfig,
        callbacks: {
          onmessage: (message: any) => {
            if (isClosed || ws.readyState !== 1) return;
            try {
              const inputTranscription = message?.serverContent?.inputTranscription;
              const interimInputTranscription = message?.serverContent?.interimInputTranscription;
              if (inputTranscription?.text || interimInputTranscription?.text) {
                ws.send(JSON.stringify({
                  serverContent: {
                    ...(inputTranscription?.text ? { inputTranscription } : {}),
                    ...(interimInputTranscription?.text ? { interimInputTranscription } : {}),
                  }
                }));
              }
            } catch (e) {
              console.error("Error forwarding message to WebSocket client:", e);
            }
          },
          onerror: (err: any) => {
            console.error("Gemini Live API error:", err);
            if (isClosed) return;
            const msg = err?.message || "Gemini Live API connection error.";
            sendError(msg);
          },
          onclose: (event: any) => {
            console.log("Gemini Live API connection closed:", event?.code, event?.reason || "");
            if (isClosed) return;
            // During handshake, let the catch block below send the exact structured error before closing ws
            if (!hasSentConnected) {
              return;
            }
            if (!hasSentError && event?.code && event.code !== 1000) {
              sendError(
                event?.reason || `Gemini Live session closed unexpectedly (code ${event.code}).`
              );
              return;
            }
            try { ws.close(); } catch (e) {}
          }
        }
      });

      if (isClosed || ws.readyState !== 1) {
        try { session.close(); } catch (e) {}
        session = null;
        return;
      }

      hasSentConnected = true;
      ws.send(JSON.stringify({ connected: true }));
    } catch (err: any) {
      console.error("Failed to connect to Gemini Live on server:", err);
      const msg = err?.message || "Failed to establish a live connection with Gemini.";
      sendError(msg);
      return;
    }
  });

  // Selective upgrade to allow Vite development WebSocket to co-exist
  server.on("upgrade", (request, socket, head) => {
    const pathname = url.parse(request.url || "").pathname;
    if (pathname === "/api/live-proxy") {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request);
      });
    }
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
