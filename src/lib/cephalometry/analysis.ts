import { z } from "zod";
import { LANDMARKS, type Points } from "./geometry";

const point = z.object({ x: z.number().finite().nonnegative(), y: z.number().finite().nonnegative() });
export const analysisSchema = z.object({
  version: z.literal(1),
  image: z.string().max(40_000_000).regex(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/),
  width: z.number().int().positive().max(10000), height: z.number().int().positive().max(10000),
  points: z.record(z.enum(LANDMARKS), point),
  calibration: z.number().finite().positive().max(10000).nullable(),
  age: z.string().max(5), sex: z.enum(["M", "F"]),
  report: z.string().max(200000), reportSignature: z.string().max(10000),
}).superRefine((value, ctx) => {
  for (const p of Object.values(value.points)) {
    if (p.x > value.width || p.y > value.height) ctx.addIssue({ code: "custom", message: "Punto esterno all’immagine" });
  }
});
export interface Analysis {
  version: 1; image: string; width: number; height: number; points: Points;
  calibration: number | null; age: string; sex: "M" | "F"; report: string; reportSignature: string;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/** Dedicated public HRNet model (CEPHA29), run locally; points always verified by the professional. */
export const LANDMARK_MODEL_STATUS = "public_model_unvalidated" as const;

export { readConsultationStream as readMilaStream } from "../consultation-stream";
