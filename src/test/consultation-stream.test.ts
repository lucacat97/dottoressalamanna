import { describe, expect, it, vi, afterEach } from "vitest";
import { fetchConsultation, readConsultationStream } from "@/lib/consultation-stream";

const encoder = new TextEncoder();
const delta = (text: string) => `data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}\n\n`;
const stream = (text: string, close = true) => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(encoder.encode(text)); if (close) c.close(); } });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("complete consultation delivery", () => {
  it("returns at DONE without waiting for the server to close", async () => {
    expect(await readConsultationStream(stream(delta("Consulenza completa") + "data: [DONE]\n\n", false))).toBe("Consulenza completa");
  });
  it("decodes split UTF-8 chunks and a final marker without newline", async () => {
    const bytes = encoder.encode(delta("Età e attività") + "data: [DONE]");
    const body = new ReadableStream<Uint8Array>({ start(c) { for (const byte of bytes) c.enqueue(new Uint8Array([byte])); c.close(); } });
    expect(await readConsultationStream(body)).toBe("Età e attività");
  });
  it("accepts an explicit normal finish without waiting for EOF", async () => {
    expect(await readConsultationStream(stream(delta("Completa") + 'data: {"choices":[{"finish_reason":"stop"}]}\n', false))).toBe("Completa");
  });
  it("does not offer partial text as a complete consultation", async () => {
    await expect(readConsultationStream(stream(delta("Incompleta")))).rejects.toThrow("prima di completare");
  });
  it("surfaces an error in a successful HTTP stream", async () => {
    await expect(readConsultationStream(stream('data: {"error":{"message":"Servizio non disponibile"}}\n'))).rejects.toThrow("Servizio non disponibile");
  });
  it("rejects truncated generation", async () => {
    await expect(readConsultationStream(stream(delta("Parziale") + 'data: {"choices":[{"finish_reason":"length"}]}\n'))).rejects.toThrow("non è completa");
  });
  it("stops a stalled stream instead of leaving the loader forever", async () => {
    vi.useFakeTimers();
    const result = expect(readConsultationStream(stream("", false), 1000)).rejects.toThrow("entro 3 minuti");
    await vi.advanceTimersByTimeAsync(1000);
    await result;
  });
  it("does not retry a failed request or spend another credit", async () => {
    const mock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "Nessuna consulenza disponibile" }), { status: 403 }));
    vi.stubGlobal("fetch", mock);
    await expect(fetchConsultation("/test", { method: "POST" })).rejects.toThrow("Nessuna consulenza disponibile");
    expect(mock).toHaveBeenCalledTimes(1);
  });
});