"use client";

import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import type { WordCard } from "@/types/game";

interface PlayScreenProps {
  card: WordCard;
  guessed: [boolean, boolean, boolean, boolean, boolean];
  timeLeft: number;
  totalTime: number;
  teamName: string;
  onToggleWord: (index: number) => void;
  onSkipCard: () => void;
  onTimerEnd: () => void;
}

function playTimerEndSound() {
  try {
    const ctx = new AudioContext();

    const beep = (freq: number, start: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.4, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + start + duration
      );
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };

    beep(880, 0, 0.15);
    beep(880, 0.2, 0.15);
    beep(660, 0.4, 0.4);
  } catch {
    // AudioContext not available — silent fallback
  }
}

export function PlayScreen({
  card,
  guessed,
  timeLeft,
  totalTime,
  teamName,
  onToggleWord,
  onSkipCard,
  onTimerEnd,
}: PlayScreenProps) {
  const [timeUp, setTimeUp] = useState(false);
  const soundPlayedRef = useRef(false);

  useEffect(() => {
    if (timeLeft <= 0 && !soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playTimerEndSound();
      setTimeUp(true);
    }
  }, [timeLeft]);

  const progress = (timeLeft / totalTime) * 100;
  const isUrgent = !timeUp && timeLeft <= Math.ceil(totalTime * 0.3);
  const guessedCount = guessed.filter(Boolean).length;

  return (
    <div className="flex flex-col min-h-screen no-select">
      {/* Timer header */}
      <div
        className={`px-5 pt-6 pb-4 transition-colors ${
          timeUp
            ? "bg-gray-50 dark:bg-gray-800/60"
            : isUrgent
            ? "bg-red-50 dark:bg-red-950/40"
            : "bg-white dark:bg-gray-900"
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
            {teamName}
          </span>

          {timeUp ? (
            <span className="text-2xl font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              TIJD!
            </span>
          ) : (
            <span
              className={`text-4xl font-black tabular-nums transition-colors ${
                isUrgent
                  ? "text-red-600 dark:text-red-400 animate-pulse"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {timeLeft}
            </span>
          )}
        </div>

        <ProgressBar value={timeUp ? 0 : progress} urgent={isUrgent} />

        <div className="flex justify-between mt-2 text-xs text-gray-400 dark:text-gray-600">
          <span>{guessedCount} geraden</span>
          {timeUp ? (
            <span className="text-orange-500 font-semibold">
              Pas aan indien nodig
            </span>
          ) : (
            <span>{5 - guessedCount} over</span>
          )}
        </div>
      </div>

      {/* Time-up banner */}
      {timeUp && (
        <div className="mx-4 mt-3 bg-orange-100 dark:bg-orange-950/50 border border-orange-300 dark:border-orange-700 rounded-2xl px-4 py-3 text-center animate-slide-up">
          <p className="text-orange-800 dark:text-orange-200 font-bold text-sm">
            ⏱️ Tijd is om! Corrigeer indien nodig en rond de beurt af.
          </p>
        </div>
      )}

      {/* Words */}
      <div className="flex-1 px-4 py-4 space-y-3">
        {card.words.map((word, i) => {
          const isGuessed = guessed[i];
          return (
            <button
              key={`${card.id}-${i}`}
              onClick={() => onToggleWord(i)}
              className={[
                "w-full py-5 px-6 rounded-2xl text-left transition-all duration-150 active:scale-95",
                "flex items-center justify-between gap-4",
                isGuessed
                  ? "bg-emerald-500 shadow-lg shadow-emerald-500/30"
                  : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700",
              ].join(" ")}
            >
              <span
                className={[
                  "text-2xl font-bold capitalize tracking-wide",
                  isGuessed
                    ? "text-white line-through decoration-white/60"
                    : "text-gray-900 dark:text-white",
                ].join(" ")}
              >
                {word}
              </span>
              <span className="text-2xl flex-shrink-0">
                {isGuessed ? "✓" : ""}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom action */}
      <div className="px-5 pb-8 space-y-3">
        {timeUp ? (
          <Button variant="success" size="xl" fullWidth onClick={onTimerEnd}>
            Beurt afronden ✓
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="md"
            fullWidth
            onClick={onSkipCard}
            className="text-gray-400 border border-gray-200 dark:border-gray-700"
          >
            ↩ Kaart overslaan
          </Button>
        )}
      </div>
    </div>
  );
}
