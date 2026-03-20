"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import type { Team } from "@/types/game";

const TEAM_EMOJIS = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"];

const CONFETTI_COLORS = [
  "#f97316", "#3b82f6", "#22c55e", "#eab308",
  "#a855f7", "#ec4899", "#06b6d4", "#ef4444",
];

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
}

function createConfetti(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 6 + Math.random() * 8,
    duration: 2 + Math.random() * 2,
    delay: Math.random() * 1.5,
  }));
}

interface WinScreenProps {
  teams: Team[];
  winnerIndex: number;
  onNewGame: () => void;
}

export function WinScreen({ teams, winnerIndex, onNewGame }: WinScreenProps) {
  const confettiRef = useRef(createConfetti(40));
  const winner = teams[winnerIndex];
  const winnerEmoji = TEAM_EMOJIS[winnerIndex] ?? "⚪";

  // Sort teams by score descending for leaderboard
  const sorted = [...teams]
    .map((t, i) => ({ ...t, originalIndex: i }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="relative flex flex-col min-h-screen px-5 py-12 overflow-hidden items-center">
      {/* Confetti */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {confettiRef.current.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-sm animate-confetti-fall"
            style={{
              left: `${p.x}%`,
              top: "-20px",
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 relative z-10">
        <div className="text-center space-y-4 animate-bounce-in">
          <div className="text-7xl">{winnerEmoji}</div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Winnaar
            </p>
            <h1 className="text-5xl font-black text-gray-900 dark:text-white mt-1">
              {winner.name}
            </h1>
            <p className="text-2xl font-bold text-orange-500 mt-2">
              {winner.score} punten! 🏆
            </p>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-5 py-3 bg-gray-50 dark:bg-gray-700/50">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Eindstand
            </p>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {sorted.map((team, rank) => {
              const originalEmoji = TEAM_EMOJIS[team.originalIndex] ?? "⚪";
              const medals = ["🥇", "🥈", "🥉"];
              return (
                <div
                  key={team.id}
                  className="flex items-center justify-between px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl w-8">
                      {medals[rank] ?? `${rank + 1}.`}
                    </span>
                    <span className="text-lg">{originalEmoji}</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200">
                      {team.name}
                    </span>
                  </div>
                  <span className="font-black text-xl text-gray-700 dark:text-gray-300 tabular-nums">
                    {team.score}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* New game */}
      <div className="w-full max-w-sm mt-8 relative z-10">
        <Button onClick={onNewGame} fullWidth size="xl">
          🎉 Nieuw spel
        </Button>
      </div>
    </div>
  );
}
