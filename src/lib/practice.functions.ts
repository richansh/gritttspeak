import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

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

    await supabaseAdmin.from("practice_sessions").insert({
      speaker_id: speakerId!,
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

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-3.7-flash",
        messages: [
          {
            role: "system",
            content:
              "You write model answers for one-minute impromptu speeches. Reply with 4-6 sentences of plain spoken English, no headings, no bullet points, no markdown. Open with a crisp definition, give one concrete example or study, and close with a memorable takeaway. Stay accurate and specific.",
          },
          {
            role: "user",
            content: `Topic: "${data.title}" (genre: ${data.genre}). Give a model 1-minute spoken explanation.`,
          },
        ],
      }),
    });

    if (!res.ok) {
      const message = await res.text();
      if (res.status === 429) throw new Error("Too many requests right now — try again in a moment.");
      if (res.status === 402) throw new Error("AI credits are exhausted for this workspace.");
      throw new Error(`AI request failed (${res.status}): ${message.slice(0, 200)}`);
    }

    const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = json.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("The AI returned an empty explanation.");
    return { explanation: text };
  });
