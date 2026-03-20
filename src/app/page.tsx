"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { HomeScreen } from "@/components/HomeScreen";
import { GameSetup } from "@/components/GameSetup";
import { TurnStart } from "@/components/TurnStart";
import { PlayScreen } from "@/components/PlayScreen";
import { EndOfTurn } from "@/components/EndOfTurn";
import { WinScreen } from "@/components/WinScreen";
import { shuffleDeck } from "@/data/cards";
import type { GamePhase, GameState, Team, WordCard } from "@/types/game";

const STORAGE_KEY = "30sec-game-state";

const INITIAL_GUESSED: [boolean, boolean, boolean, boolean, boolean] = [
  false, false, false, false, false,
];

function createInitialState(): GameState {
  return {
    phase: "home",
    teams: [],
    currentTeamIndex: 0,
    targetScore: 30,
    timerDuration: 30,
    deck: [],
    deckIndex: 0,
    currentGuessed: [...INITIAL_GUESSED],
    lastTurnScore: 0,
    darkMode: false,
    roundNumber: 1,
  };
}

function loadPersistedState(): GameState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as GameState;
    // Never restore mid-turn: drop back to turn-start so the timer resets cleanly
    const safePhase: GamePhase =
      parsed.phase === "playing" ? "turn-start" : parsed.phase;
    return {
      ...parsed,
      phase: safePhase,
      currentGuessed: [...INITIAL_GUESSED],
    };
  } catch {
    return null;
  }
}

export default function GamePage() {
  const [state, setState] = useState<GameState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ─── Hydration: restore from localStorage once on mount ────
  useEffect(() => {
    const persisted = loadPersistedState();
    if (persisted) setState(persisted);
    setHydrated(true);
  }, []);

  // ─── Persist: save to localStorage on every state change ───
  useEffect(() => {
    if (!hydrated) return;
    // Don't persist transient screens that don't need recovery
    if (state.phase === "home" || state.phase === "setup") {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  // ─── Dark mode class ────────────────────────────────────────
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state.darkMode]);

  // ─── Timer tick during playing phase ───────────────────────
  useEffect(() => {
    if (state.phase !== "playing") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state.phase]);

  // ─── Actions ────────────────────────────────────────────────

  const handleToggleDark = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const handleGoToSetup = useCallback(() => {
    setState((prev) => ({ ...prev, phase: "setup" }));
  }, []);

  const handleSetupConfirm = useCallback(
    (teams: Team[], targetScore: number, timerDuration: number, cards: WordCard[]) => {
      const deck = shuffleDeck(cards);
      setState((prev) => ({
        ...prev,
        phase: "turn-start",
        teams,
        targetScore,
        timerDuration,
        currentTeamIndex: 0,
        deck,
        deckIndex: 0,
        currentGuessed: [...INITIAL_GUESSED],
        lastTurnScore: 0,
        roundNumber: 1,
      }));
    },
    []
  );

  const handleStartTurn = useCallback(() => {
    setTimeLeft(state.timerDuration);
    setState((prev) => ({
      ...prev,
      phase: "playing",
      currentGuessed: [...INITIAL_GUESSED],
    }));
  }, [state.timerDuration]);

  const handleToggleWord = useCallback((index: number) => {
    setState((prev) => {
      const updated = [...prev.currentGuessed] as [
        boolean,
        boolean,
        boolean,
        boolean,
        boolean
      ];
      updated[index] = !updated[index];
      return { ...prev, currentGuessed: updated };
    });
  }, []);

  const advanceDeckIndex = useCallback(
    (currentDeckIndex: number, currentDeck: WordCard[]) => {
      const next = currentDeckIndex + 1;
      if (next >= currentDeck.length) {
        return { newDeck: shuffleDeck(currentDeck), newIndex: 0 };
      }
      return { newDeck: currentDeck, newIndex: next };
    },
    []
  );

  const handleSkipCard = useCallback(() => {
    setState((prev) => {
      const { newDeck, newIndex } = advanceDeckIndex(prev.deckIndex, prev.deck);
      return {
        ...prev,
        deck: newDeck,
        deckIndex: newIndex,
        currentGuessed: [...INITIAL_GUESSED],
      };
    });
  }, [advanceDeckIndex]);

  const handleTimerEnd = useCallback(() => {
    setState((prev) => {
      const guessedCount = prev.currentGuessed.filter(Boolean).length;
      const updatedTeams = prev.teams.map((team, i) =>
        i === prev.currentTeamIndex
          ? { ...team, score: team.score + guessedCount }
          : team
      );
      const updatedCurrentTeam = updatedTeams[prev.currentTeamIndex];
      const nextPhase: GamePhase =
        updatedCurrentTeam.score >= prev.targetScore ? "win" : "end-of-turn";
      return {
        ...prev,
        teams: updatedTeams,
        phase: nextPhase,
        lastTurnScore: guessedCount,
      };
    });
  }, []);

  const handleNextTurn = useCallback(() => {
    setState((prev) => {
      const nextTeamIndex = (prev.currentTeamIndex + 1) % prev.teams.length;
      const { newDeck, newIndex } = advanceDeckIndex(prev.deckIndex, prev.deck);
      const nextRound =
        nextTeamIndex === 0 ? prev.roundNumber + 1 : prev.roundNumber;
      return {
        ...prev,
        phase: "turn-start",
        currentTeamIndex: nextTeamIndex,
        deck: newDeck,
        deckIndex: newIndex,
        currentGuessed: [...INITIAL_GUESSED],
        roundNumber: nextRound,
      };
    });
  }, [advanceDeckIndex]);

  const handleStopGame = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  }, []);

  const handleNewGame = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  }, []);

  // ─── Derived values ────────────────────────────────────────

  const currentCard = state.deck[state.deckIndex] ?? state.deck[0];
  const winnerIndex = state.teams.reduce(
    (best, team, i) =>
      team.score > (state.teams[best]?.score ?? -1) ? i : best,
    0
  );

  // ─── Render ────────────────────────────────────────────────

  // Prevent flash of wrong state before hydration
  if (!hydrated) return null;

  const bgClass =
    "min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors";

  switch (state.phase) {
    case "home":
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <HomeScreen
              onStart={handleGoToSetup}
              darkMode={state.darkMode}
              onToggleDark={handleToggleDark}
            />
          </div>
        </main>
      );

    case "setup":
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <GameSetup
              onConfirm={handleSetupConfirm}
              onBack={() => setState((prev) => ({ ...prev, phase: "home" }))}
            />
          </div>
        </main>
      );

    case "turn-start":
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <TurnStart
              teams={state.teams}
              currentTeamIndex={state.currentTeamIndex}
              targetScore={state.targetScore}
              timerDuration={state.timerDuration}
              roundNumber={state.roundNumber}
              onStartTurn={handleStartTurn}
              onStopGame={handleStopGame}
            />
          </div>
        </main>
      );

    case "playing":
      if (!currentCard) return null;
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <PlayScreen
              card={currentCard}
              guessed={state.currentGuessed}
              timeLeft={timeLeft}
              totalTime={state.timerDuration}
              teamName={state.teams[state.currentTeamIndex]?.name ?? ""}
              onToggleWord={handleToggleWord}
              onSkipCard={handleSkipCard}
              onTimerEnd={handleTimerEnd}
            />
          </div>
        </main>
      );

    case "end-of-turn":
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <EndOfTurn
              teams={state.teams}
              currentTeamIndex={state.currentTeamIndex}
              targetScore={state.targetScore}
              lastTurnScore={state.lastTurnScore}
              onNext={handleNextTurn}
              onStopGame={handleStopGame}
            />
          </div>
        </main>
      );

    case "win":
      return (
        <main className={bgClass}>
          <div className="max-w-md mx-auto">
            <WinScreen
              teams={state.teams}
              winnerIndex={winnerIndex}
              onNewGame={handleNewGame}
            />
          </div>
        </main>
      );
  }
}
