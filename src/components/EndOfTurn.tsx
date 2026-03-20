"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Scoreboard } from "@/components/Scoreboard";
import type { Team } from "@/types/game";

const TEAM_EMOJIS = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"];

interface EndOfTurnProps {
  teams: Team[];
  currentTeamIndex: number;
  targetScore: number;
  lastTurnScore: number;
  onNext: () => void;
  onStopGame: () => void;
}

const SCORE_COMMENTS: Record<number, string> = {
  0: "Helaas… misschien de volgende keer!",
  1: "Dat was een begin!",
  2: "Aardig gedaan!",
  3: "Lekker bezig!",
  4: "Wauw, bijna perfect!",
  5: "PERFECTE SCORE! 🎉",
};

function getComment(score: number): string {
  return SCORE_COMMENTS[score] ?? `${score} punten – top!`;
}

export function EndOfTurn({
  teams,
  currentTeamIndex,
  targetScore,
  lastTurnScore,
  onNext,
  onStopGame,
}: EndOfTurnProps) {
  const [confirming, setConfirming] = useState(false);
  const currentTeam = teams[currentTeamIndex];
  const emoji = TEAM_EMOJIS[currentTeamIndex] ?? "⚪";
  const nextTeamIndex = (currentTeamIndex + 1) % teams.length;
  const nextTeam = teams[nextTeamIndex];
  const nextEmoji = TEAM_EMOJIS[nextTeamIndex] ?? "⚪";

  return (
    <div className="flex flex-col min-h-screen px-5 py-8 animate-slide-up">
      {/* Stop button */}
      <div className="flex justify-end mb-2">
        {confirming ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Spel stoppen?
            </span>
            <button
              onClick={onStopGame}
              className="text-sm font-bold text-red-500 hover:text-red-600 px-2 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              Ja
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="text-sm font-bold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Nee
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            className="text-sm text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            ✕ Stop spel
          </button>
        )}
      </div>

      {/* Score reveal */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="text-center space-y-2">
          <p className="text-sm font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
            {emoji} {currentTeam.name}
          </p>
          <div className="text-8xl font-black text-orange-500 tabular-nums animate-bounce-in">
            +{lastTurnScore}
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            {getComment(lastTurnScore)}
          </p>
        </div>

        {/* Total */}
        <div className="bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 rounded-2xl px-8 py-4 text-center">
          <p className="text-sm text-orange-600 dark:text-orange-400 font-semibold">
            Totaal {currentTeam.name}
          </p>
          <p className="text-3xl font-black text-orange-700 dark:text-orange-300">
            {currentTeam.score} punten
          </p>
        </div>

        {/* Scoreboard */}
        <div className="w-full">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
            Stand
          </p>
          <Scoreboard
            teams={teams}
            currentTeamIndex={currentTeamIndex}
            targetScore={targetScore}
          />
        </div>
      </div>

      {/* Next turn */}
      <div className="mt-6 space-y-3 max-w-md mx-auto w-full">
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Volgende beurt:{" "}
          <strong className="text-gray-800 dark:text-gray-200">
            {nextEmoji} {nextTeam.name}
          </strong>
        </p>
        <Button onClick={onNext} fullWidth size="xl">
          Volgende beurt ▶
        </Button>
      </div>
    </div>
  );
}
