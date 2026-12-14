import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const MONTHLY_LIMIT = 30;
const TOOL_NAME = "orthodontic-diagnosis";

import { ORTHODONTIC_SYSTEM_PROMPT as SYSTEM_PROMPT } from "../_shared/ai-prompts.ts";
import { AMCOP_ORTHO_ADDENDUM, applyAmcopTemplate } from "../_shared/amcop.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // ── Authenticate user via JWT ──
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Non autenticato." }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Sessione non valida. Effettua nuovamente il login." }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const userId = user.id;

    // ── Server-side access check: admin, abbonamento attivo o consulti una tantum ──
    const serviceClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const apiKeyId: string | null = null;
    {
      const { data: allowance, error: allowanceError } = await serviceClient.rpc("consume_ai_consultation", { _user_id: userId });
      if (allowanceError) console.error("consume_ai_consultation error:", allowanceError);
      if (!allowance || (allowance as { allowed?: boolean }).allowed !== true) {
        return new Response(
          JSON.stringify({ error: "Nessuna consulenza disponibile. Attiva un abbonamento MILA o richiedi consulti una tantum." }),
          { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }



    const body = await req.json();
    const { nome, cognome, age, sex, angolo_sellare, anb, wits, angolo_articolare, angolo_goniaco, rapporto_ns_gome, classe_dentale } = body;

    if (!age || !sex || angolo_sellare == null || anb == null || wits == null || angolo_articolare == null || angolo_goniaco == null) {
      return new Response(
        JSON.stringify({ error: "Dati incompleti. Inserisci tutti i campi obbligatori." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch accumulated retro-feedback
    const { data: feedbackRows } = await serviceClient.rpc("get_tool_feedback", { _tool_name: TOOL_NAME });
    const feedbackSection = feedbackRows && feedbackRows.length > 0
      ? `\n\n=== RETRO-FEEDBACK DAL PROFESSIONISTA (CORREZIONI ACCUMULATE) ===\nQueste sono indicazioni fornite dal professionista dopo aver analizzato consulenze precedenti. DEVI tenerne conto SEMPRE:\n${feedbackRows.map((r: { feedback: string }, i: number) => `${i + 1}. ${r.feedback}`).join("\n")}\n=== FINE RETRO-FEEDBACK ===`
      : "";

    // Fetch active knowledge base entries (global + orthodontic)
    const { data: knowledgeRows } = await serviceClient.rpc("get_active_ai_knowledge", { _scope: "orthodontic" });
    const knowledgeSection = knowledgeRows && knowledgeRows.length > 0
      ? `\n\n=== KNOWLEDGE BASE AGGIUNTIVA ===\n${knowledgeRows.map((r: { title: string; content: string }, i: number) => `${i + 1}. [${r.title}]\n${r.content}`).join("\n\n")}\n=== FINE KNOWLEDGE BASE ===`
      : "";

    const patientName = nome && cognome ? `${nome} ${cognome}` : (nome || cognome || "Paziente");
    const userMessage = `Analizza i seguenti valori cefalometrici e fornisci la consulenza ortodontica con scelta del dispositivo terapeutico:

- Paziente: ${patientName}
- Età: ${age} anni
- Sesso: ${sex}
- Angolo Sellare (N-S-Ar): ${angolo_sellare}°
- ANB: ${anb}°
- Wits: ${wits} mm
- Angolo Articolare (S-Ar-Go): ${angolo_articolare}°
- Angolo Goniaco (Ar-Go-Me): ${angolo_goniaco}°
${rapporto_ns_gome ? `- Rapporto NS/GoMe: ${rapporto_ns_gome}` : ""}
${classe_dentale ? `- Classe dentale/funzionale: ${classe_dentale}` : ""}`;

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-5-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT + AMCOP_ORTHO_ADDENDUM + knowledgeSection + feedbackSection },
          { role: "user", content: userMessage },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Troppe richieste. Riprova tra qualche minuto." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Crediti AI esauriti. Contatta l'amministratore." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Errore nel servizio AI. Riprova più tardi." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // ── Log usage server-side ──
    await serviceClient.from("ai_usage_log").insert({ user_id: userId, tool_name: TOOL_NAME });
    if (apiKeyId) {
      await serviceClient.from("api_usage_log").insert({ api_key_id: apiKeyId, tool_name: "orthodontic" });
      await serviceClient.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", apiKeyId);
    }

    // ── Buffer dello stream AI e applicazione del template Metodo AMCOP ──
    // (stessa logica dell'API esterna: foto dispositivo + istruzioni d'uso brochure)
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let sseBuffer = "";
    let markdown = "";
    let complete = false;
    try {
    while (!complete) {
      const { done, value } = await reader.read();
      if (done) break;
      sseBuffer += decoder.decode(value, { stream: true });
      let idx: number;
      while (!complete && (idx = sseBuffer.indexOf("\n")) !== -1) {
        let line = sseBuffer.slice(0, idx);
        sseBuffer = sseBuffer.slice(idx + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (!line.startsWith("data: ")) continue;
        const payload = line.slice(6).trim();
        if (payload === "[DONE]") { complete = true; break; }
        if (!payload) continue;
        const event = JSON.parse(payload);
        if (event.error) throw new Error("Generazione della consulenza interrotta dal servizio AI");
        const choice = event.choices?.[0];
        if (choice?.delta?.content) markdown += choice.delta.content;
        if (choice?.finish_reason === "stop") complete = true;
        else if (choice?.finish_reason) throw new Error("Consulenza incompleta");
      }
    }
    } finally {
      void reader.cancel().catch(() => {});
      reader.releaseLock();
    }
    if (!complete || !markdown.trim()) throw new Error("Consulenza non completata");

    const amcop = applyAmcopTemplate(markdown, Number(age));
    markdown = amcop.markdown;
    // Foto del dispositivo servita dal bucket privato via funzione amcop-image (mai fetch live da amcop.it)
    markdown = markdown.replace(
      amcop.device.imageUrl,
      `${supabaseUrl}/functions/v1/amcop-image?d=${amcop.device.key.toLowerCase()}`
    );

    const sseOut = `data: ${JSON.stringify({ choices: [{ delta: { content: markdown } }] })}\n\ndata: [DONE]\n\n`;
    return new Response(new TextEncoder().encode(sseOut), {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("orthodontic-diagnosis error:", e);
    return new Response(
      JSON.stringify({ error: "Si è verificato un errore interno. Riprova più tardi." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
