"use client";

import { Button } from "@/components/ui/Button";

interface HomeScreenProps {
  onStart: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function HomeScreen({ onStart, darkMode, onToggleDark }: HomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen px-6 py-12 animate-fade-in">
      {/* Dark mode toggle */}
      <div className="w-full flex justify-end">
        <button
          onClick={onToggleDark}
          className="text-2xl p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Donkere modus"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center gap-6 flex-1 justify-center">
        <div className="text-7xl animate-pulse-scale select-none">⏱️</div>
        <div className="text-center">
          <h1 className="text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            30 Seconden
          </h1>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-400 font-medium">
            Het ultieme feestwoordspel
          </p>
        </div>

        {/* How to play teaser */}
        <div className="mt-4 bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 rounded-2xl p-5 max-w-sm w-full text-sm text-orange-900 dark:text-orange-200 space-y-2">
          <p className="font-bold text-base">Hoe speel je mee?</p>
          <ol className="list-decimal list-inside space-y-1 text-orange-800 dark:text-orange-300">
            <li>Maak teams aan en kies een doelscore</li>
            <li>Leg 5 woorden uit in 30 seconden</li>
            <li>Elk geraden woord = 1 punt</li>
            <li>Het team met de meeste punten wint!</li>
          </ol>
        </div>
      </div>

      {/* CTA */}
      <div className="w-full max-w-sm space-y-3">
        <Button onClick={onStart} fullWidth size="xl">
          🎉 Nieuw spel starten
        </Button>
        <p className="text-center text-xs text-gray-400 dark:text-gray-600">
          {/* intentionally empty – clean footer */}
        </p>
      </div>
    </div>
  );
}
