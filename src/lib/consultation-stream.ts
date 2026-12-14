const TIMEOUT_MESSAGE = "La consulenza non è stata completata entro 3 minuti. Non inviare richieste ripetute; riprova più tardi o contatta l’amministratore.";

/** Only deliver complete consultations; DONE ends reading even if the connection stays open. */
export async function readConsultationStream(body: ReadableStream<Uint8Array>, timeoutMs = 180_000): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "", output = "", complete = false;
  let timer: ReturnType<typeof setTimeout>;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(TIMEOUT_MESSAGE));
      void reader.cancel().catch(() => {});
    }, timeoutMs);
  });
  const consume = (line: string) => {
    if (!line.startsWith("data:")) return;
    const raw = line.slice(5).trim();
    if (!raw) return;
    if (raw === "[DONE]") { complete = true; return; }
    const event = JSON.parse(raw);
    if (event.error) throw new Error(typeof event.error === "string" ? event.error : event.error.message || "Generazione interrotta.");
    const choice = event.choices?.[0];
    output += choice?.delta?.content ?? "";
    if (choice?.finish_reason === "stop") complete = true;
    else if (choice?.finish_reason) throw new Error("La consulenza è stata interrotta e non è completa. Contatta l’amministratore.");
  };
  try {
    while (!complete) {
      const { value, done } = await Promise.race([reader.read(), deadline]);
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
      let index: number;
      while (!complete && (index = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, index);
        buffer = buffer.slice(index + 1);
        consume(line);
      }
      if (done) {
        if (!complete && buffer.trim()) consume(buffer);
        break;
      }
    }
    if (!complete) throw new Error("La connessione si è interrotta prima di completare la consulenza. Contatta l’amministratore prima di riprovare.");
    if (!output.trim()) throw new Error("Nessuna consulenza ricevuta. Contatta l’amministratore.");
    return output;
  } finally {
    clearTimeout(timer!);
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

/** Bound both the initial request and its stream, without automatic retries or extra credit consumption. */
export async function fetchConsultation(url: string, init: RequestInit): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 180_000);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    if (!response.ok || !response.body) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Impossibile ottenere la consulenza. Riprova più tardi.");
    }
    return await readConsultationStream(response.body);
  } catch (error) {
    if (controller.signal.aborted) throw new Error(TIMEOUT_MESSAGE);
    throw error;
  } finally { clearTimeout(timer); }
}