"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Scoreboard } from "@/components/Scoreboard";
import type { Team } from "@/types/game";

const TEAM_EMOJIS = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"];

interface TurnStartProps {
  teams: Team[];
  currentTeamIndex: number;
  targetScore: number;
  timerDuration: number;
  roundNumber: number;
  onStartTurn: () => void;
  onStopGame: () => void;
}

export function TurnStart({
  teams,
  currentTeamIndex,
  targetScore,
  timerDuration,
  roundNumber,
  onStartTurn,
  onStopGame,
}: TurnStartProps) {
  const [confirming, setConfirming] = useState(false);
  const currentTeam = teams[currentTeamIndex];
  const emoji = TEAM_EMOJIS[currentTeamIndex] ?? "⚪";

  return (
    <div className="flex flex-col min-h-screen px-5 py-8 animate-slide-up">
      {/* Top bar: round + stop */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Ronde {roundNumber}
        </span>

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

      {/* Current team hero */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce-in">{emoji}</div>
          <div>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
              Aan de beurt
            </p>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-1">
              {currentTeam.name}
            </h2>
          </div>
        </div>

        {/* Timer reminder */}
        <div className="bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 rounded-2xl px-8 py-4 text-center">
          <p className="text-orange-700 dark:text-orange-300 font-bold text-lg">
            ⏱️ {timerDuration} seconden
          </p>
          <p className="text-orange-600 dark:text-orange-400 text-sm mt-1">
            Leg zoveel woorden uit als mogelijk
          </p>
        </div>

        {/* Instruction */}
        <div className="text-center text-gray-500 dark:text-gray-400 text-sm max-w-xs">
          <p>
            Geef het toestel aan de uitlegger van{" "}
            <strong className="text-gray-700 dark:text-gray-300">{currentTeam.name}</strong>.
            Druk op start als iedereen klaar is.
          </p>
        </div>
      </div>

      {/* Scoreboard preview */}
      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
          Stand
        </p>
        <Scoreboard
          teams={teams}
          currentTeamIndex={currentTeamIndex}
          targetScore={targetScore}
          compact
        />
      </div>

      {/* Start button */}
      <div className="mt-6 max-w-md mx-auto w-full">
        <Button onClick={onStartTurn} fullWidth size="xl">
          ▶ Start beurt!
        </Button>
      </div>
    </div>
  );
}
