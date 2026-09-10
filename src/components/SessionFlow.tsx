import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Lightbulb, Loader2, Mic, Sparkles, Square, X } from "lucide-react";
import { toast } from "sonner";

import { RingTimer } from "@/components/RingTimer";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { genreOf, type Topic } from "@/data/topics";
import { getDeviceId } from "@/lib/device";
import {
  analyzeSpeech,
  completeSession,
  explainTopic,
  type SpeechFeedback,
} from "@/lib/practice.functions";

type Phase = "setup" | "prep" | "speech" | "review";

export function SessionFlow({
  topic,
  onClose,
  onCompleted,
  prepMinutes: prepDefault = 10,
  speechMinutes = 1,
}: {
  topic: Topic;
  onClose: () => void;
  onCompleted?: (streak: number) => void;
  /** Research minutes from settings (10–60). */
  prepMinutes?: number;
  /** Speaking minutes from settings (1–10). */
  speechMinutes?: number;
}) {
  const speechSeconds = speechMinutes * 60;
  const genre = genreOf(topic.genre);
  const [phase, setPhase] = useState<Phase>("setup");
  const [prepMinutes, setPrepMinutes] = useState(prepDefault);
  const [remaining, setRemaining] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);
  const [feedback, setFeedback] = useState<SpeechFeedback | null>(null);
  const [analyzing, setAnalyzing] = useState(false);


  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const savedRef = useRef(false);

  const save = useServerFn(completeSession);
  const explain = useServerFn(explainTopic);
  const analyze = useServerFn(analyzeSpeech);

  const stopRecording = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorder?.stream.getTracks().forEach((track) => track.stop());
    recorderRef.current = null;
    setRecording(false);
  }, []);

  const finishSession = useCallback(
    async (spokeSeconds: number) => {
      stopRecording();
      setPhase("review");
      if (savedRef.current) return;
      savedRef.current = true;
      try {
        const result = await save({
          data: {
            deviceId: getDeviceId(),
            topicId: topic.id,
            topicTitle: topic.title,
            genre: genre.label,
            prepSeconds: prepMinutes * 60,
            spokeSeconds,
          },
        });
        onCompleted?.(result.streak);
        toast.success(`Session logged — 🔥 ${result.streak} day streak`);
      } catch {
        toast.error("Couldn't save this session.");
      }
    },
    [genre.label, onCompleted, prepMinutes, save, stopRecording, topic.id, topic.title],
  );

  const startSpeech = useCallback(async () => {
    setPhase("speech");
    setRemaining(speechSeconds);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size > 0) {
          setAudioBlob(blob);
          setAudioUrl(URL.createObjectURL(blob));
        }
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      toast.error("Microphone unavailable — speaking without recording.");
    }
  }, [speechSeconds]);


  // Countdown driver for both timed phases.
  useEffect(() => {
    if (phase !== "prep" && phase !== "speech") return;
    const id = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (remaining > 0) return;
    if (phase === "prep") void startSpeech();
    if (phase === "speech") void finishSession(speechSeconds);
  }, [finishSession, phase, remaining, startSpeech]);

  useEffect(() => () => stopRecording(), [stopRecording]);

  const generateExplanation = async () => {
    setExplaining(true);
    try {
      const result = await explain({ data: { title: topic.title, genre: genre.label } });
      setExplanation(result.explanation);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't generate an explanation.");
    } finally {
      setExplaining(false);
    }
  };

  const analyzeRecording = async () => {
    if (!audioBlob) return;
    setAnalyzing(true);
    try {
      const bytes = new Uint8Array(await audioBlob.arrayBuffer());
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      const result = await analyze({
        data: {
          audioBase64: btoa(binary),
          mimeType: audioBlob.type || "audio/webm",
          topic: topic.title,
          question: topic.question,
        },
      });
      setFeedback(result);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't analyze this recording.");
    } finally {
      setAnalyzing(false);
    }
  };

  const urgent = phase === "speech" && remaining <= 10;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stage/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col gap-6 px-5 pb-16 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            {phase === "setup"
              ? "Your topic"
              : phase === "prep"
                ? "Prep"
                : phase === "speech"
                  ? "Speaking"
                  : "Review"}
          </span>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close session">
            <X className="size-5" />
          </Button>
        </div>

        <div className="cue-card rounded-3xl p-6 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-primary">{topic.nature}</span>
          <h1 className="mt-3 text-2xl font-semibold leading-snug text-card-foreground sm:text-3xl">
            {topic.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{topic.question}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <span aria-hidden>{genre.icon}</span> {genre.label}
          </span>
        </div>

        {phase === "setup" && (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Research time</span>
                <span className="timer-numerals text-2xl text-primary">{prepMinutes} min</span>
              </div>
              <Slider
                className="mt-5"
                min={10}
                max={60}
                step={5}
                value={[prepMinutes]}
                onValueChange={([value]) => setPrepMinutes(value ?? 10)}
                aria-label="Research minutes"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>10 min</span>
                <span>60 min</span>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Speaking time: {speechMinutes} min (change in settings)
              </p>
            </div>

            <Button
              size="lg"
              className="h-16 w-full rounded-2xl text-base font-semibold"
              onClick={() => {
                setRemaining(prepMinutes * 60);
                setPhase("prep");
              }}
            >
              Start Prep Timer
            </Button>
          </div>
        )}

        {(phase === "prep" || phase === "speech") && (
          <div className="space-y-6">
            <RingTimer
              remaining={remaining}
              total={phase === "prep" ? prepMinutes * 60 : speechSeconds}
              label={phase === "prep" ? "prep left" : "speech left"}
              urgent={urgent}
            />

            {phase === "speech" && (
              <div className="flex flex-col items-center gap-2">
                {recording && (
                  <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="rec-dot size-2.5 rounded-full bg-destructive" />
                    Recording…
                  </span>
                )}
                {urgent && (
                  <span className="text-sm font-semibold text-warn">Wrap it up — 10 seconds</span>
                )}
              </div>
            )}

            {phase === "prep" ? (
              <div className="grid gap-3">
                <Button
                  size="lg"
                  className="h-16 w-full rounded-2xl text-base font-semibold"
                  onClick={() => void startSpeech()}
                >
                  <Mic className="mr-2 size-5" /> Start Speech Now
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-14 w-full rounded-2xl text-base text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    stopRecording();
                    onClose();
                  }}
                >
                  <Square className="mr-2 size-4" /> Stop & End Session
                </Button>
              </div>
            ) : (
              <Button
                size="lg"
                variant="secondary"
                className="h-16 w-full rounded-2xl text-base font-semibold"
                onClick={() => void finishSession(speechSeconds - remaining)}
              >
                <Square className="mr-2 size-4" /> Stop & Review
              </Button>
            )}
          </div>
        )}

        {phase === "review" && (
          <div className="space-y-5">
            {audioUrl ? (
              <div className="rounded-3xl border border-border bg-card/60 p-5">
                <p className="mb-3 text-sm text-muted-foreground">Listen back</p>
                <audio controls src={audioUrl} className="w-full" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No recording was captured for this round.
              </p>
            )}

            {audioBlob && (
              <div className="glass rounded-3xl p-5">
                <div className="flex items-start gap-3">
                  <span className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <Sparkles className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-card-foreground">Your speaking snapshot</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Get a coach&apos;s read on your ideas, structure, clarity, and delivery.
                    </p>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="mt-4 h-14 w-full rounded-2xl text-base font-semibold"
                  disabled={analyzing}
                  onClick={() => void analyzeRecording()}
                >
                  {analyzing && <Loader2 className="mr-2 size-5 animate-spin" />}
                  {feedback ? "Review Again" : "Rate My Speech"}
                </Button>
              </div>
            )}

            {feedback && (
              <div className="space-y-4">
                <div className="cue-card flex items-center gap-4 rounded-3xl p-5">
                  <div className="flex size-20 shrink-0 flex-col items-center justify-center rounded-full border-2 border-primary/40 bg-card/50">
                    <span className="timer-numerals text-3xl font-semibold text-primary">
                      {feedback.score.toFixed(1)}
                    </span>
                    <span className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                      out of 10
                    </span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-primary">Coach&apos;s read</p>
                    <p className="mt-2 text-sm leading-relaxed text-card-foreground">{feedback.summary}</p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="glass rounded-3xl p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                      <CheckCircle2 className="size-4 text-primary" /> What worked
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {feedback.strengths.map((item) => <li key={item}>• {item}</li>)}
                    </ul>
                  </div>
                  <div className="glass rounded-3xl p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                      <Lightbulb className="size-4 text-primary" /> Try next time
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {feedback.improvements.map((item) => <li key={item}>• {item}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="rounded-3xl border border-primary/20 bg-primary/5 p-5 text-sm leading-relaxed text-card-foreground">
                  <span className="font-semibold">One delivery move: </span>{feedback.deliveryTip}
                </div>
              </div>
            )}

            <Button
              size="lg"
              variant="secondary"
              className="h-14 w-full rounded-2xl text-base font-semibold"
              disabled={explaining}
              onClick={() => void generateExplanation()}
            >
              {explaining && <Loader2 className="mr-2 size-5 animate-spin" />}
              {explanation ? "Regenerate Model Explanation" : "Show a Model Explanation"}
            </Button>

            {explanation && (
              <div className="rounded-3xl border border-border bg-card/60 p-5 text-sm leading-relaxed text-card-foreground">
                {explanation}
              </div>
            )}

            <Button
              variant="ghost"
              className="h-14 w-full rounded-2xl text-base"
              onClick={onClose}
            >
              Done
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
