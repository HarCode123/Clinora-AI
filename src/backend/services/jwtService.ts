import jwt from "jsonwebtoken";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// Ephemeral fallback secrets generated at runtime if env vars are not supplied
let fallbackJwtSecret: string | null = null;
let fallbackRefreshSecret: string | null = null;
let warnedEphemeralSecret = false;

const JWT_ISSUER = "clinora-clinical-ai";

function getJwtSecret(): string {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length > 0) {
    return process.env.JWT_SECRET.trim();
  }
  if (!fallbackJwtSecret) {
    fallbackJwtSecret = crypto.randomBytes(32).toString("hex");
    if (!warnedEphemeralSecret) {
      warnedEphemeralSecret = true;
      console.warn("⚠️ [JWTService] JWT_SECRET / JWT_REFRESH_SECRET not set. Using ephemeral runtime signing secrets (set these in production).");
    }
  }
  return fallbackJwtSecret;
}

function getJwtRefreshSecret(): string {
  if (process.env.JWT_REFRESH_SECRET && process.env.JWT_REFRESH_SECRET.trim().length > 0) {
    return process.env.JWT_REFRESH_SECRET.trim();
  }
  if (!fallbackRefreshSecret) {
    fallbackRefreshSecret = crypto.randomBytes(32).toString("hex");
    if (!warnedEphemeralSecret) {
      warnedEphemeralSecret = true;
      console.warn("⚠️ [JWTService] JWT_SECRET / JWT_REFRESH_SECRET not set. Using ephemeral runtime signing secrets (set these in production).");
    }
  }
  return fallbackRefreshSecret;
}

export interface AuthUserPayload {
  userId: string;
  email: string;
  role: "doctor" | "patient";
  name: string;
  patientId?: string;
}

export interface JwtTokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: string; // e.g. "15m"
  tokenType: string;
}

// Local Refresh Token Whitelist Persistence for revocation
const REFRESH_TOKENS_PATH = path.join(process.cwd(), "refresh_tokens_local.json");

class RefreshTokenStore {
  private activeTokens: Set<string> = new Set();

  constructor() {
    this.loadFromDisk();
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(REFRESH_TOKENS_PATH)) {
        const raw = fs.readFileSync(REFRESH_TOKENS_PATH, "utf-8");
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          this.activeTokens = new Set(list);
        }
      }
    } catch (e) {
      console.warn("⚠️ [JWTService] Could not read refresh tokens file, starting empty.");
    }
  }

  private saveToDisk() {
    try {
      fs.writeFileSync(REFRESH_TOKENS_PATH, JSON.stringify(Array.from(this.activeTokens), null, 2), "utf-8");
    } catch (e) {
      console.error("❌ [JWTService] Failed to persist active refresh tokens to disk:", e);
    }
  }

  public add(token: string) {
    this.activeTokens.add(token);
    this.saveToDisk();
  }

  public has(token: string): boolean {
    return this.activeTokens.has(token);
  }

  public remove(token: string) {
    this.activeTokens.delete(token);
    this.saveToDisk();
  }
}

const refreshTokenStore = new RefreshTokenStore();

/**
 * Generate Access Token (15 Minutes validity)
 */
export function generateAccessToken(payload: AuthUserPayload): string {
  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: "15m",
    issuer: JWT_ISSUER,
    subject: payload.userId
  });
}

/**
 * Generate Refresh Token (7 Days validity)
 */
export function generateRefreshToken(payload: AuthUserPayload): string {
  const refreshToken = jwt.sign(
    { userId: payload.userId, role: payload.role, type: "refresh" },
    getJwtRefreshSecret(),
    {
      expiresIn: "7d",
      issuer: JWT_ISSUER,
      subject: payload.userId
    }
  );

  refreshTokenStore.add(refreshToken);
  return refreshToken;
}

/**
 * Generate both Access Token and Refresh Token
 */
export function generateTokenPair(payload: AuthUserPayload): JwtTokenPair {
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return {
    accessToken,
    refreshToken,
    expiresIn: "15m",
    tokenType: "Bearer"
  };
}

/**
 * Verify Access Token
 */
export function verifyAccessToken(token: string): AuthUserPayload | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret(), { issuer: JWT_ISSUER }) as AuthUserPayload;
    return decoded;
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      console.warn("🔒 [JWTService] Access Token expired");
    } else {
      console.warn("🔒 [JWTService] Invalid Access Token signature or structure:", err.message);
    }
    return null;
  }
}

/**
 * Verify Refresh Token
 */
export function verifyRefreshToken(token: string): { userId: string; role: "doctor" | "patient" } | null {
  try {
    if (!refreshTokenStore.has(token)) {
      console.warn("🔒 [JWTService] Refresh Token has been revoked or is not in active store");
      return null;
    }

    const decoded = jwt.verify(token, getJwtRefreshSecret(), { issuer: JWT_ISSUER }) as {
      userId: string;
      role: "doctor" | "patient";
      type: string;
    };

    if (decoded.type !== "refresh") {
      return null;
    }

    return { userId: decoded.userId, role: decoded.role };
  } catch (err: any) {
    console.warn("🔒 [JWTService] Invalid or expired Refresh Token:", err.message);
    return null;
  }
}

/**
 * Revoke a Refresh Token on logout or rotation
 */
export function revokeRefreshToken(token: string): boolean {
  if (refreshTokenStore.has(token)) {
    refreshTokenStore.remove(token);
    return true;
  }
  return false;
}
