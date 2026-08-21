import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";

import { SessionFlow } from "@/components/SessionFlow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TOPICS, genreOf, type Topic } from "@/data/topics";
import { getDeviceId } from "@/lib/device";
import { getProgress, saveReminderEmail } from "@/lib/practice.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Unprompted — Impromptu Speaking Practice" },
      {
        name: "description",
        content:
          "Spin a research-grade topic, prep for up to 10 minutes, then speak for one minute. Record yourself, compare with an AI model answer, and keep your streak alive.",
      },
      { property: "og:title", content: "Unprompted — Impromptu Speaking Practice" },
      {
        property: "og:description",
        content:
          "Random paradoxes, mental models and theories for daily one-minute impromptu speaking practice.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [deviceId, setDeviceId] = useState("");
  const [email, setEmail] = useState("");
  const [savedEmail, setSavedEmail] = useState(false);

  const fetchProgress = useServerFn(getProgress);
  const saveEmail = useServerFn(saveReminderEmail);

  useEffect(() => setDeviceId(getDeviceId()), []);

  const progress = useQuery({
    queryKey: ["progress", deviceId],
    enabled: deviceId.length > 0,
    queryFn: () => fetchProgress({ data: { deviceId } }),
  });

  const spin = () => {
    setSpinning(true);
    window.setTimeout(() => {
      const picked = TOPICS[Math.floor(Math.random() * TOPICS.length)]!;
      setTopic(picked);
      setSpinning(false);
    }, 550);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 pb-16 pt-6">
      <header className="flex items-center justify-between">
        <span className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium">
          🔥 {progress.data?.streak ?? 0} {progress.data?.streak === 1 ? "day" : "days"}
        </span>
        <span className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
          Unprompted
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center gap-8 py-14 text-center">
        <div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Step into the
            <span className="block text-primary">spotlight.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-sm text-muted-foreground">
            One random idea worth arguing about. Prep briefly, then speak for sixty seconds.
          </p>
        </div>

        <Button
          size="lg"
          onClick={spin}
          disabled={spinning}
          className="glow-soft h-40 w-40 rounded-full text-xl font-semibold uppercase tracking-widest"
        >
          {spinning ? <Sparkles className="size-8 spin-slow" /> : "Spin"}
        </Button>

        <Button asChild variant="secondary" className="h-14 w-full max-w-xs rounded-2xl text-base">
          <Link to="/topics">
            <Search className="mr-2 size-4" /> Browse topics by genre
          </Link>
        </Button>
      </section>

      <section className="rounded-3xl border border-border bg-card/50 p-5">
        <p className="text-sm font-medium">Streak reminders</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Add your email and we&apos;ll nudge you if 12 hours pass without a session.
        </p>
        <form
          className="mt-4 flex gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            if (!deviceId || !email) return;
            await saveEmail({ data: { deviceId, email } });
            setSavedEmail(true);
          }}
        >
          <Input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@school.edu"
            className="h-12 rounded-xl"
          />
          <Button type="submit" className="h-12 rounded-xl px-5">
            {savedEmail ? "Saved" : "Save"}
          </Button>
        </form>
      </section>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Longest streak {progress.data?.longest ?? 0} · {progress.data?.totalSessions ?? 0} sessions
        logged
      </p>

      {topic && (
        <SessionFlow
          topic={topic}
          onClose={() => {
            setTopic(null);
            void progress.refetch();
          }}
        />
      )}

      <span className="sr-only">{genreOf("general").label}</span>
    </main>
  );
}
