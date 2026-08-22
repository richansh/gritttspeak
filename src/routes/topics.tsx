import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";

import { SessionFlow } from "@/components/SessionFlow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GENRES, TOPICS, genreOf, type Topic } from "@/data/topics";
import { useSessionSettings } from "@/lib/settings";

export const Route = createFileRoute("/topics")({
  head: () => ({
    meta: [
      { title: "Browse Speaking Topics by Genre — Unprompted" },
      {
        name: "description",
        content:
          "Search and filter 45+ impromptu speaking topics — paradoxes, mental models and theories across psychology, economics, philosophy, marketing, tech and more.",
      },
      { property: "og:title", content: "Browse Speaking Topics by Genre — Unprompted" },
      {
        property: "og:description",
        content:
          "Filter research-grade impromptu speaking topics by genre or search by keyword, concept or nature of the idea.",
      },
    ],
  }),
  component: Topics,
});

function Topics() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<string | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const { settings } = useSessionSettings();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOPICS.filter((item) => {
      if (genre && item.genre !== genre) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.nature,
        item.blurb,
        genreOf(item.genre).label,
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [genre, query]);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 pb-20 pt-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon" aria-label="Back home">
          <Link to="/">
            <ArrowLeft className="size-5" />
          </Link>
        </Button>
        <h1 className="display-type text-xl font-semibold">Find a topic</h1>
      </div>

      <div className="relative mt-5">
        <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search paradoxes, theories, concepts…"
          className="h-14 rounded-2xl pl-11 text-base"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setGenre(null)}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            genre === null
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card/50 text-muted-foreground"
          }`}
        >
          All
        </button>
        {GENRES.map((item) => (
          <button
            key={item.id}
            onClick={() => setGenre(genre === item.id ? null : item.id)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              genre === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card/50 text-muted-foreground"
            }`}
          >
            <span aria-hidden className="mr-1">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {results.length} topics
      </p>

      <ul className="mt-3 space-y-3">
        {results.map((item) => {
          const g = genreOf(item.genre);
          return (
            <li key={item.id} className="rounded-3xl border border-border bg-card/60 p-5">
              <span className="text-xs uppercase tracking-[0.18em] text-primary">
                {item.nature}
              </span>
              <h2 className="mt-2 text-lg font-semibold leading-snug">{item.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.blurb}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  <span aria-hidden>{g.icon}</span> {g.label}
                </span>
                <Button className="h-12 rounded-xl px-5" onClick={() => setTopic(item)}>
                  Practise this
                </Button>
              </div>
            </li>
          );
        })}
      </ul>

      {results.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Nothing matched. Try a broader keyword.
        </p>
      )}

      {topic && (
        <SessionFlow
          topic={topic}
          prepMinutes={settings.prepMinutes}
          speechMinutes={settings.speechMinutes}
          onClose={() => setTopic(null)}
        />
      )}
    </main>
  );
}
