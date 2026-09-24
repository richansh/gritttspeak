import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

async function readResponsesStream(res: Response): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let output = "";

  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    buffer += decoder.decode(chunk.value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const event of events) {
      for (const line of event.split("\n")) {
        if (!line.startsWith("data: ")) continue;
        const payload = line.slice(6);
        if (payload === "[DONE]") continue;
        try {
          const parsed = JSON.parse(payload) as { type?: string; delta?: string };
          if (parsed.type === "response.output_text.delta" && parsed.delta) output += parsed.delta;
        } catch {
          // Ignore incomplete or non-JSON stream metadata.
        }
      }
    }
  }
  return output.trim();
}

async function callLovableResponses(apiKey: string, input: unknown): Promise<string> {
  const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": apiKey,
      "X-Lovable-AIG-SDK": "fetch",
    },
    body: JSON.stringify({
      model: "openai/gpt-6-astra",
      input,
      stream: true,
      store: false,
      reasoning: { effort: "medium", summary: "auto" },
      include: ["reasoning.encrypted_content"],
    }),
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(`AI request failed (${res.status}): ${message.slice(0, 300)}`);
  }
  const text = await readResponsesStream(res);
  if (!text) throw new Error("The AI returned an empty response.");
  return text;
}

async function transcribeSpeech(
  apiKey: string,
  audioBase64: string,
  format: "m4a" | "webm",
): Promise<string> {
  const bytes = Uint8Array.from(atob(audioBase64), (character) => character.charCodeAt(0));
  const mimeType = format === "m4a" ? "audio/mp4" : "audio/webm";
  const form = new FormData();
  form.append("model", "google/gemini-3.5-transcribe");
  form.append("file", new Blob([bytes], { type: mimeType }), `speech.${format}`);

  const res = await fetch("https://ai.gateway.lovable.dev/v1/audio/transcriptions", {
    method: "POST",
    headers: {
      "Lovable-API-Key": apiKey,
      "X-Lovable-AIG-SDK": "fetch",
    },
    body: form,
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(`Speech transcription failed (${res.status}): ${message.slice(0, 300)}`);
  }

  const json = (await res.json()) as { text?: string };
  const transcript = json.text?.trim() ?? "";
  if (!transcript) throw new Error("The speech transcript was empty.");
  return transcript;
}

const deviceSchema = z.object({ deviceId: z.string().min(8).max(64) });

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

export const getProgress = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => deviceSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: speaker } = await supabaseAdmin
      .from("speakers")
      .select("id, email, current_streak, longest_streak, last_session_date")
      .eq("device_id", data.deviceId)
      .maybeSingle();

    if (!speaker) {
      return { streak: 0, longest: 0, totalSessions: 0, email: null as string | null, doneToday: false };
    }

    const { count } = await supabaseAdmin
      .from("practice_sessions")
      .select("id", { count: "exact", head: true })
      .eq("speaker_id", speaker.id);

    const last = speaker.last_session_date;
    const gap = last ? daysBetween(last, today()) : null;
    const streak = gap !== null && gap > 1 ? 0 : speaker.current_streak;

    return {
      streak,
      longest: speaker.longest_streak,
      totalSessions: count ?? 0,
      email: speaker.email,
      doneToday: gap === 0,
    };
  });

export const completeSession = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        deviceId: z.string().min(8).max(64),
        topicId: z.string().max(120),
        topicTitle: z.string().max(200),
        genre: z.string().max(60),
        prepSeconds: z.number().int().min(0).max(3600),
        spokeSeconds: z.number().int().min(0).max(3600),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const now = new Date().toISOString();
    const day = today();

    const { data: existing } = await supabaseAdmin
      .from("speakers")
      .select("id, current_streak, longest_streak, last_session_date")
      .eq("device_id", data.deviceId)
      .maybeSingle();

    let speakerId = existing?.id;
    let streak = 1;
    let longest = 1;

    if (existing) {
      const gap = existing.last_session_date ? daysBetween(existing.last_session_date, day) : null;
      streak = gap === 0 ? existing.current_streak : gap === 1 ? existing.current_streak + 1 : 1;
      longest = Math.max(existing.longest_streak, streak);
      await supabaseAdmin
        .from("speakers")
        .update({
          current_streak: streak,
          longest_streak: longest,
          last_session_date: day,
          last_session_at: now,
        })
        .eq("id", existing.id);
    } else {
      const { data: created, error } = await supabaseAdmin
        .from("speakers")
        .insert({
          device_id: data.deviceId,
          current_streak: 1,
          longest_streak: 1,
          last_session_date: day,
          last_session_at: now,
        })
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      speakerId = created.id;
    }

    if (!speakerId) throw new Error("Could not create a speaker profile.");

    await supabaseAdmin.from("practice_sessions").insert({
      speaker_id: speakerId,
      topic_id: data.topicId,
      topic_title: data.topicTitle,
      genre: data.genre,
      prep_seconds: data.prepSeconds,
      spoke_seconds: data.spokeSeconds,
    });

    return { streak, longest };
  });

export const saveReminderEmail = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ deviceId: z.string().min(8).max(64), email: z.string().email().max(200) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("speakers")
      .upsert({ device_id: data.deviceId, email: data.email }, { onConflict: "device_id" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const explainTopic = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ title: z.string().max(200), genre: z.string().max(60) }).parse(data),
  )
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("AI is not configured yet.");

    const text = await callLovableResponses(apiKey, [
      {
        role: "developer",
        content:
          "Write a model answer for an impromptu speech. Reply with 4-6 sentences of plain spoken English, no headings, bullets, or markdown. Open with a crisp definition, give one concrete example or study, and close with a memorable takeaway. Stay accurate and specific.",
      },
      {
        role: "user",
        content: `Topic: "${data.title}" (genre: ${data.genre}). Give a model spoken explanation.`,
      },
    ]);
    return { explanation: text };
  });

const speechFeedbackSchema = z.object({
  audioBase64: z.string().min(100).max(15_000_000),
  mimeType: z.string().max(80),
  topic: z.string().max(200),
  question: z.string().max(500),
  audioSignals: z
    .object({
      durationSeconds: z.number().min(0).max(3600),
      silenceRatio: z.number().min(0).max(1),
      averageLevel: z.number().min(0).max(1),
      volumeVariation: z.number().min(0).max(1),
    })
    .nullable(),
});

export type CategoryDetail = {
  observation: string;
  improve: string;
  evidence: string;
};

export type SpeechFeedback = {
  score: number;
  summary: string;
  categoryScores: {
    ideas: number;
    structure: number;
    clarity: number;
    delivery: number;
  };
  categoryDetails: {
    ideas: CategoryDetail;
    structure: CategoryDetail;
    clarity: CategoryDetail;
    delivery: CategoryDetail;
  };
  strongestMoment: string;
  priorityFocus: string;
  strengths: string[];
  improvements: string[];
  deliveryTip: string;
  nextAttemptDrill: string;
};

function parseFeedback(raw: string): SpeechFeedback {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const parsed = JSON.parse(cleaned) as Partial<SpeechFeedback>;
  const categoryKeys = ["ideas", "structure", "clarity", "delivery"] as const;
  const hasCategoryDetails =
    typeof parsed.categoryDetails === "object" &&
    parsed.categoryDetails !== null &&
    categoryKeys.every((key) => {
      const detail = parsed.categoryDetails?.[key];
      return (
        typeof detail === "object" &&
        detail !== null &&
        typeof detail.observation === "string" &&
        typeof detail.improve === "string" &&
        typeof detail.evidence === "string"
      );
    });

  if (
    typeof parsed.score !== "number" ||
    typeof parsed.summary !== "string" ||
    typeof parsed.categoryScores !== "object" ||
    parsed.categoryScores === null ||
    typeof parsed.categoryScores.ideas !== "number" ||
    typeof parsed.categoryScores.structure !== "number" ||
    typeof parsed.categoryScores.clarity !== "number" ||
    typeof parsed.categoryScores.delivery !== "number" ||
    !hasCategoryDetails ||
    typeof parsed.strongestMoment !== "string" ||
    typeof parsed.priorityFocus !== "string" ||
    !Array.isArray(parsed.strengths) ||
    !Array.isArray(parsed.improvements) ||
    typeof parsed.deliveryTip !== "string" ||
    typeof parsed.nextAttemptDrill !== "string"
  ) {
    throw new Error("The AI returned an incomplete speech review.");
  }

  const clamp = (value: number) => Math.max(0, Math.min(10, Math.round(value * 10) / 10));
  return {
    score: clamp(parsed.score),
    summary: parsed.summary,
    categoryScores: {
      ideas: clamp(parsed.categoryScores.ideas),
      structure: clamp(parsed.categoryScores.structure),
      clarity: clamp(parsed.categoryScores.clarity),
      delivery: clamp(parsed.categoryScores.delivery),
    },
    categoryDetails: {
      ideas: parsed.categoryDetails.ideas,
      structure: parsed.categoryDetails.structure,
      clarity: parsed.categoryDetails.clarity,
      delivery: parsed.categoryDetails.delivery,
    },
    strongestMoment: parsed.strongestMoment,
    priorityFocus: parsed.priorityFocus,
    strengths: parsed.strengths.filter((item): item is string => typeof item === "string").slice(0, 3),
    improvements: parsed.improvements
      .filter((item): item is string => typeof item === "string")
      .slice(0, 3),
    deliveryTip: parsed.deliveryTip,
    nextAttemptDrill: parsed.nextAttemptDrill,
  };
}

export const analyzeSpeech = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => speechFeedbackSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("AI is not configured yet.");

    const format = data.mimeType.includes("mp4") ? "m4a" : "webm";
    const transcript = await transcribeSpeech(apiKey, data.audioBase64, format);
    const text = await callLovableResponses(apiKey, [
      {
        role: "developer",
        content:
          "You are a kind but rigorous extempore speaking coach. Evaluate the supplied transcript for relevance, depth of ideas, structure, clarity, and delivery. Be specific to what was actually said. Score delivery across verbal fluency and phrasing, then use the measured audio signals when present to discuss vocal performance only in terms supported by them: audible level, steadiness, and silence patterns. Do not claim to assess pitch, tone, pronunciation, confidence, or exact pace unless the evidence supports it. For each category, write a short observation, one actionable improvement, and one evidence note. Prioritize the single change that would most improve the next attempt. Return only valid JSON with exactly these keys: score (0-10), summary (2 concise sentences), categoryScores (object with ideas, structure, clarity, delivery; each 0-10), categoryDetails (object with ideas, structure, clarity, delivery; each has observation, improve, evidence), strongestMoment (one specific observed moment), priorityFocus (one short phrase), strengths (exactly 2 concise evidence-based strings), improvements (exactly 2 prioritized actionable strings), deliveryTip (one practical sentence), nextAttemptDrill (one concrete 2-minute drill). Never invent quotes, timing, word counts, filler-word counts, or details absent from the transcript or audio signals. If audio signals are null, say vocal performance could not be reliably assessed instead of guessing.",
      },
      {
        role: "user",
        content: `Topic: ${data.topic}\nPrompt: ${data.question}\nMeasured audio signals (may be null): ${JSON.stringify(data.audioSignals)}\nSpeech transcript:\n${transcript}\n\nReview this extempore speech against the prompt.`,
      },
    ]);

    try {
      return parseFeedback(text);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "The AI returned an unreadable speech review.");
    }
  });
