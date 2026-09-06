import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState } from "react";
import { Search, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

import { SessionFlow } from "@/components/SessionFlow";
import { SettingsSheet } from "@/components/SettingsSheet";
import { SpinWheel } from "@/components/SpinWheel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GENRES, TOPICS, genreOf, type Topic } from "@/data/topics";
import { getDeviceId } from "@/lib/device";
import { getProgress, saveReminderEmail } from "@/lib/practice.functions";
import { useSessionSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grittt — Impromptu Speaking Practice" },
      {
        name: "description",
        content:
          "Spin a research-grade topic, research for up to an hour, then speak against the clock. Record yourself, compare with an AI model answer, and keep your streak alive.",
      },
      { property: "og:title", content: "Grittt — Impromptu Speaking Practice" },
      {
        property: "og:description",
        content:
          "Random paradoxes, mental models and theories for daily impromptu speaking practice.",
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
  const [query, setQuery] = useState("");
  const [genres, setGenres] = useState<string[]>([]);
  const [topicsOpen, setTopicsOpen] = useState(false);

  const { settings, update } = useSessionSettings();
  const fetchProgress = useServerFn(getProgress);
  const saveEmail = useServerFn(saveReminderEmail);

  useEffect(() => setDeviceId(getDeviceId()), []);

  const progress = useQuery({
    queryKey: ["progress", deviceId],
    enabled: deviceId.length > 0,
    queryFn: () => fetchProgress({ data: { deviceId } }),
  });

  const pool = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOPICS.filter((item) => {
      if (genres.length > 0 && !genres.includes(item.genre)) return false;
      if (!q) return true;
      return [item.title, item.nature, item.question, genreOf(item.genre).label, ...item.keywords]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [genres, query]);

  const matches = pool.slice(0, topicsOpen ? 12 : 5);

  const spin = () => {
    if (pool.length === 0) return;
    setSpinning(true);
    window.setTimeout(() => {
      setTopic(pool[Math.floor(Math.random() * pool.length)]!);
      setSpinning(false);
    }, 900);
  };

  const toggleGenre = (id: string) =>
    setGenres((current) =>
      current.includes(id) ? current.filter((g) => g !== id) : [...current, id],
    );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 pb-16 pt-6">
      <header className="flex items-center justify-between">
        <span className="glass rounded-full px-4 py-2 text-sm font-medium">
          🔥 {progress.data?.streak ?? 0} {progress.data?.streak === 1 ? "day" : "days"}
        </span>
        <span className="display-type text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Grittt
        </span>
      </header>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search paradoxes, theories, concepts…"
          className="glass h-14 rounded-2xl border-0 pl-11 text-base"
        />
      </div>

      {/* Genre filters */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          onClick={() => setGenres([])}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
            genres.length === 0
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card/40 text-muted-foreground"
          }`}
        >
          All
        </button>
        {GENRES.map((item) => (
          <button
            key={item.id}
            onClick={() => toggleGenre(item.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
              genres.includes(item.id)
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card/40 text-muted-foreground"
            }`}
          >
            <span aria-hidden className="mr-1">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>

      {pool.length > 0 && (
        <div className="mt-3">
          <Button
            variant="ghost"
            className="glass h-12 w-full justify-between rounded-2xl px-4 text-sm"
            onClick={() => setTopicsOpen((open) => !open)}
            aria-expanded={topicsOpen}
          >
            <span>{topicsOpen ? "Hide matching topics" : `Show matching topics (${pool.length})`}</span>
            {topicsOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </Button>
          {topicsOpen && (
            <ul className="mt-2 max-h-80 space-y-2 overflow-y-auto pr-1">
              {matches.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setTopic(item)}
                    className="glass flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left"
                  >
                    <span>
                      <span className="block text-xs uppercase tracking-[0.16em] text-primary">
                        {item.nature}
                      </span>
                      <span className="block text-sm font-medium">{item.title}</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <section className="flex flex-1 flex-col items-center justify-center gap-8 py-10 text-center">
        <div>
          <h1 className="display-type text-4xl font-semibold leading-tight sm:text-5xl">
            Step into the
            <span className="block text-primary">spotlight.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-sm text-muted-foreground">
            {pool.length} ideas in play. Research for {settings.prepMinutes} min, then speak for{" "}
            {settings.speechMinutes} min.
          </p>
        </div>

        <SpinWheel spinning={spinning} onSpin={spin} disabled={pool.length === 0} />

        <div className="flex w-full flex-col items-center gap-3">
          <SettingsSheet settings={settings} onChange={update} />
          <Button
            asChild
            variant="ghost"
            className="h-12 w-full max-w-xs rounded-2xl text-sm text-muted-foreground"
          >
            <Link to="/topics">Browse all topics by genre</Link>
          </Button>
        </div>
      </section>

      <section className="glass rounded-3xl p-5">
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
          prepMinutes={settings.prepMinutes}
          speechMinutes={settings.speechMinutes}
          onClose={() => {
            setTopic(null);
            void progress.refetch();
          }}
        />
      )}
    </main>
  );
}
