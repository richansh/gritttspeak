import { useEffect, useState } from "react";

export type SessionSettings = {
  /** Minutes allowed for speaking (1–10). */
  speechMinutes: number;
  /** Minutes allowed for research/prep (10–60). */
  prepMinutes: number;
};

export const DEFAULT_SETTINGS: SessionSettings = { speechMinutes: 1, prepMinutes: 10 };

const KEY = "unprompted.settings";

function read(): SessionSettings {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SessionSettings>;
    return {
      speechMinutes: Math.min(10, Math.max(1, parsed.speechMinutes ?? 1)),
      prepMinutes: Math.min(60, Math.max(10, parsed.prepMinutes ?? 10)),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Client-only settings store backed by localStorage. */
export function useSessionSettings() {
  const [settings, setSettings] = useState<SessionSettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSettings(read());
    setHydrated(true);
  }, []);

  const update = (next: Partial<SessionSettings>) => {
    setSettings((current) => {
      const merged = { ...current, ...next };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(merged));
      } catch {
        /* ignore quota errors */
      }
      return merged;
    });
  };

  return { settings, update, hydrated };
}
