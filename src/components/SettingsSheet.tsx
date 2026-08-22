import { Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import type { SessionSettings } from "@/lib/settings";

export function SettingsSheet({
  settings,
  onChange,
}: {
  settings: SessionSettings;
  onChange: (next: Partial<SessionSettings>) => void;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="secondary"
          className="glass h-14 w-full max-w-xs rounded-2xl text-base font-medium"
        >
          <Settings2 className="mr-2 size-4" /> Session settings
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-3xl border-border bg-card/95">
        <SheetHeader className="text-left">
          <SheetTitle className="font-display text-2xl">Session settings</SheetTitle>
          <SheetDescription>Tune how long you research and how long you speak.</SheetDescription>
        </SheetHeader>

        <div className="space-y-7 px-4 pb-8">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Speaking time</span>
              <span className="timer-numerals text-2xl text-primary">
                {settings.speechMinutes} min
              </span>
            </div>
            <Slider
              className="mt-5"
              min={1}
              max={10}
              step={1}
              value={[settings.speechMinutes]}
              onValueChange={([value]) => onChange({ speechMinutes: value ?? 1 })}
              aria-label="Speaking minutes"
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>1 min</span>
              <span>10 min</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Research time</span>
              <span className="timer-numerals text-2xl text-primary">
                {settings.prepMinutes} min
              </span>
            </div>
            <Slider
              className="mt-5"
              min={10}
              max={60}
              step={5}
              value={[settings.prepMinutes]}
              onValueChange={([value]) => onChange({ prepMinutes: value ?? 10 })}
              aria-label="Research minutes"
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>10 min</span>
              <span>60 min</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
