import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Brain,
  ChevronDown,
  Compass,
  Lightbulb,
  Map,
  Atom,
  Gem,
  LocateFixed,
  NotebookPen,
  Rocket,
  Satellite,
  Search,
  Shapes,
  Sparkles,
  Star,
  Telescope,
  Waves,
} from "lucide-react";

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
  const [genresOpen, setGenresOpen] = useState(false);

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

  const genreSummary =
    genres.length === 0
      ? "All genres"
      : genres.length === 1
        ? genreOf(genres[0] ?? "").label
        : `${genres.length} genres selected`;

  return (
    <main className="relative isolate mx-auto flex min-h-screen w-full max-w-xl flex-col overflow-hidden px-5 pb-16 pt-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Telescope className="motif-float absolute left-[4%] top-[15%] size-9 -rotate-12 text-primary/30" />
        <Star className="motif-float-slow absolute right-[7%] top-[23%] size-6 text-secondary-foreground/35" />
        <Map className="motif-float-delayed absolute right-[1%] top-[43%] size-11 rotate-12 text-accent/45" />
        <Brain className="motif-float-slow absolute bottom-[28%] left-[2%] size-10 -rotate-12 text-secondary-foreground/30" />
        <BookOpen className="motif-float-delayed absolute bottom-[16%] right-[7%] size-9 rotate-6 text-primary/25" />
        <Compass className="motif-float absolute bottom-[8%] left-[12%] size-7 -rotate-12 text-accent-foreground/25" />
        <Lightbulb className="motif-float-slow absolute left-[1%] top-[60%] size-7 rotate-12 text-secondary-foreground/30" />
        <Sparkles className="motif-float-delayed absolute right-[15%] top-[9%] size-5 text-primary/35" />
        <Satellite className="motif-float-delayed absolute left-[15%] top-[5%] size-6 -rotate-12 text-accent-foreground/25" />
        <Rocket className="motif-float-slow absolute right-[18%] top-[34%] size-7 rotate-12 text-primary/25" />
        <Atom className="motif-float absolute left-[5%] top-[39%] size-8 text-accent-foreground/25" />
        <Gem className="motif-float-delayed absolute right-[3%] top-[67%] size-7 -rotate-12 text-secondary-foreground/30" />
        <NotebookPen className="motif-float-slow absolute left-[8%] bottom-[36%] size-7 rotate-6 text-primary/25" />
        <LocateFixed className="motif-float absolute right-[12%] bottom-[29%] size-6 text-accent-foreground/30" />
        <Shapes className="motif-float-delayed absolute left-[30%] bottom-[10%] size-6 text-secondary-foreground/25" />
        <Waves className="motif-float-slow absolute right-[29%] bottom-[5%] size-8 text-primary/20" />
        <span className="motif-dot absolute left-[18%] top-[31%] size-1.5 rounded-full bg-primary/45" />
        <span className="motif-dot absolute right-[23%] top-[52%] size-1 rounded-full bg-secondary-foreground/40" />
        <span className="motif-dot absolute bottom-[23%] left-[26%] size-1.5 rounded-full bg-accent-foreground/30" />
      </div>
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
      <div className="relative mt-3">
        <Button
          variant="ghost"
          className="glass h-12 w-full justify-between rounded-2xl px-4 text-sm"
          onClick={() => setGenresOpen((open) => !open)}
          aria-expanded={genresOpen}
          aria-controls="genre-options"
        >
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            {genreSummary}
          </span>
          <ChevronDown className={`size-4 transition-transform ${genresOpen ? "rotate-180" : ""}`} />
        </Button>

        {genresOpen && (
          <div
            id="genre-options"
            className="glass animate-fade-in mt-2 grid grid-cols-2 gap-2 rounded-2xl p-2 sm:grid-cols-3"
          >
            <Button
              variant="ghost"
              className={`h-auto min-h-10 justify-start rounded-xl px-3 py-2 text-left text-xs ${
                genres.length === 0 ? "bg-primary text-primary-foreground" : ""
              }`}
              onClick={() => setGenres([])}
            >
              All genres
            </Button>
            {GENRES.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className={`h-auto min-h-10 justify-start rounded-xl px-3 py-2 text-left text-xs ${
                  genres.includes(item.id) ? "bg-primary text-primary-foreground" : ""
                }`}
                onClick={() => toggleGenre(item.id)}
              >
                <span aria-hidden>{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </Button>
            ))}
          </div>
        )}
      </div>

      <section className="flex flex-1 flex-col items-center justify-center gap-8 py-10 text-center">
        <div>
          <h1 className="display-type text-4xl font-semibold leading-tight sm:text-5xl">
            Step into the
            <span className="block text-primary">spotlight.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-sm text-muted-foreground">
            Spin a topic, research for {settings.prepMinutes} min, then speak for {settings.speechMinutes} min.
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
