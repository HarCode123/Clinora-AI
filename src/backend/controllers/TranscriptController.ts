import { Request, Response } from "express";
import { TranscriptModel } from "../models/TranscriptModel.ts";
import { EMRModel } from "../models/EMRModel.ts";
import { PrescriptionService, AiConfigurationError } from "../services/PrescriptionService.ts";

export class TranscriptController {
  /**
   * Saves a finalized transcript to the database exactly as generated,
   * then automatically runs the medical AI pipeline to extract a structured EMR,
   * inserting the resulting EMR row linked via consultationId.
   * POST /api/transcripts/save
   */
  static async saveTranscript(req: Request, res: Response): Promise<void> {
    try {
      const { doctorId, patientId, transcript } = req.body;

      // 1. Validate Input Params
      if (!doctorId || typeof doctorId !== "string" || doctorId.trim() === "") {
        res.status(400).json({
          success: false,
          error: "Validation Error",
          message: "A valid 'doctorId' is required."
        });
        return;
      }

      if (!patientId || typeof patientId !== "string" || patientId.trim() === "") {
        res.status(400).json({
          success: false,
          error: "Validation Error",
          message: "A valid 'patientId' is required."
        });
        return;
      }

      if (!transcript || typeof transcript !== "string" || transcript.trim() === "") {
        res.status(400).json({
          success: false,
          error: "Validation Error",
          message: "A non-empty 'transcript' text is required to save."
        });
        return;
      }

      console.log(`📥 [TranscriptController] Received save request for Patient: ${patientId}, Doctor: ${doctorId}`);

      // 2. Insert raw transcript into database using our model (exact match, no formatting or AI changes)
      const transcriptRecord = await TranscriptModel.create(
        doctorId.trim(),
        patientId.trim(),
        transcript.trim()
      );

      const consultationId = transcriptRecord.id;
      if (!consultationId) {
        throw new Error("Failed to retrieve a valid consultationId from the transcript record.");
      }

      console.log(`🧠 [TranscriptController] Saved transcript under Consultation ID: ${consultationId}. Triggering clinical EMR extraction...`);

      // 3. Attempt AI EMR extraction; if AI key is missing/unavailable, still persist a Pending AI Review EMR entry honestly
      let aiStatus: "completed" | "unavailable" = "completed";
      let aiNotice: string | undefined;
      let structuredEMR = {
        chiefComplaint: transcript.trim().slice(0, 180),
        symptoms: transcript.trim(),
        diagnosis: "Pending AI Extraction (GEMINI_API_KEY not configured)",
        medications: "Not Mentioned",
        dosage: "Not Mentioned",
        advice: "Manual clinician review required",
        followUp: "Not Mentioned"
      };

      try {
        structuredEMR = await PrescriptionService.generateEMR(transcript.trim());
      } catch (aiErr: any) {
        aiStatus = "unavailable";
        aiNotice = aiErr instanceof AiConfigurationError
          ? aiErr.message
          : (aiErr?.message || "AI EMR extraction is currently unavailable.");
        console.warn("⚠️ [TranscriptController] Transcript persisted, but AI EMR extraction skipped:", aiNotice);
      }

      // 4. Save EMR to database, referencing the consultation transcript ID
      const emrRecord = await EMRModel.create(
        consultationId,
        patientId.trim(),
        doctorId.trim(),
        structuredEMR.chiefComplaint,
        structuredEMR.symptoms,
        structuredEMR.diagnosis,
        structuredEMR.medications,
        structuredEMR.dosage,
        structuredEMR.advice,
        structuredEMR.followUp,
        aiStatus === "completed" ? "Completed" : "Pending AI Review"
      );

      console.log(`✅ [TranscriptController] Relational EMR Record saved with EMR ID: ${emrRecord.emrId} (AI status: ${aiStatus})`);

      // 5. Return response with honest AI extraction status
      res.status(201).json({
        success: true,
        aiStatus,
        aiNotice,
        message: aiStatus === "completed"
          ? "Transcript saved and structured EMR generated/persisted successfully."
          : "Transcript saved to database, but automatic AI EMR extraction was skipped because GEMINI_API_KEY is unavailable.",
        data: {
          transcript: transcriptRecord,
          emr: emrRecord
        }
      });
      
    } catch (err: any) {
      console.error("❌ [TranscriptController] Error saving transcript or structuring EMR:", err);
      
      // Handle database or backend errors gracefully
      res.status(500).json({
        success: false,
        error: "Database / Server Error",
        message: "An internal server error occurred while writing EMR data to the database.",
        details: process.env.NODE_ENV !== "production" ? err.message : undefined
      });
    }
  }

  /**
   * Optional/Extended API to list saved transcripts.
   * GET /api/transcripts
   */
  static async getTranscripts(req: Request, res: Response): Promise<void> {
    try {
      const records = await TranscriptModel.findAll();
      res.status(200).json({
        success: true,
        data: records
      });
    } catch (err: any) {
      console.error("❌ [TranscriptController] Error fetching transcripts:", err);
      res.status(500).json({
        success: false,
        error: "Database Error",
        message: "Failed to retrieve transcripts from database."
      });
    }
  }
}
