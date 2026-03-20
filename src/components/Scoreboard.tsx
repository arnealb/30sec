"use client";

import type { Team } from "@/types/game";

interface ScoreboardProps {
  teams: Team[];
  currentTeamIndex: number;
  targetScore: number;
  compact?: boolean;
}

const TEAM_EMOJIS = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"];

export function Scoreboard({
  teams,
  currentTeamIndex,
  targetScore,
  compact = false,
}: ScoreboardProps) {
  return (
    <div className={`space-y-2 ${compact ? "" : "px-1"}`}>
      {teams.map((team, i) => {
        const isActive = i === currentTeamIndex;
        const progress = Math.min(100, (team.score / targetScore) * 100);

        return (
          <div
            key={team.id}
            className={[
              "rounded-2xl px-4 py-3 transition-all",
              isActive
                ? "bg-orange-50 dark:bg-orange-950/50 ring-2 ring-orange-400"
                : "bg-gray-50 dark:bg-gray-800/60",
            ].join(" ")}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{TEAM_EMOJIS[i] ?? "⚪"}</span>
                <span
                  className={`font-bold text-sm truncate max-w-[140px] ${
                    isActive
                      ? "text-orange-700 dark:text-orange-300"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {team.name}
                  {isActive && !compact && (
                    <span className="ml-2 text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">
                      aan de beurt
                    </span>
                  )}
                </span>
              </div>
              <span
                className={`text-xl font-black tabular-nums ${
                  isActive
                    ? "text-orange-600 dark:text-orange-400"
                    : "text-gray-700 dark:text-gray-200"
                }`}
              >
                {team.score}
              </span>
            </div>

            {/* Score progress bar */}
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isActive ? "bg-orange-400" : "bg-gray-400 dark:bg-gray-500"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
