import { createFileRoute } from "@tanstack/react-router";

/**
 * Called on a schedule. Finds speakers with a reminder email who have not
 * practised in 12+ hours (and who were not reminded in the last 12 hours),
 * and queues a streak reminder email for them.
 */
export const Route = createFileRoute("/api/public/hooks/streak-reminder")({
  server: {
    handlers: {
      POST: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const cutoff = new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString();

        const { data: speakers, error } = await supabaseAdmin
          .from("speakers")
          .select("id, email, current_streak, last_session_at, last_reminder_at")
          .not("email", "is", null)
          .lt("last_session_at", cutoff)
          .limit(200);

        if (error) {
          return Response.json({ ok: false, error: error.message }, { status: 500 });
        }

        const due = (speakers ?? []).filter(
          (s) => !s.last_reminder_at || s.last_reminder_at < cutoff,
        );

        for (const speaker of due) {
          // Delivery hook: swap in the project's email sender once an email
          // domain is configured. The reminder is recorded either way so a
          // speaker is never nagged more than once every 12 hours.
          console.log(
            `[streak-reminder] due for ${speaker.email} (streak ${speaker.current_streak})`,
          );
          await supabaseAdmin
            .from("speakers")
            .update({ last_reminder_at: new Date().toISOString() })
            .eq("id", speaker.id);
        }

        return Response.json({ ok: true, reminded: due.length });
      },
    },
  },
});
