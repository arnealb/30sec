"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { PackEditor } from "@/components/PackEditor";
import { BUILT_IN_PACKS, loadCustomPacks, saveCustomPacks, buildDeck } from "@/data/packs";
import type { Team, CardPack, WordCard } from "@/types/game";

interface GameSetupProps {
  onConfirm: (teams: Team[], targetScore: number, timerDuration: number, cards: WordCard[]) => void;
  onBack: () => void;
}

const TIMER_OPTIONS = [15, 30, 45, 60];
const SCORE_OPTIONS = [10, 20, 30, 50, 75, 100];

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

function createTeam(name: string): Team {
  return { id: generateId(), name, score: 0 };
}

type View = "main" | "editPack";

export function GameSetup({ onConfirm, onBack }: GameSetupProps) {
  // Setup state
  const [teams, setTeams] = useState<Team[]>([
    createTeam("Team Rood"),
    createTeam("Team Blauw"),
  ]);
  const [targetScore, setTargetScore] = useState(30);
  const [timerDuration, setTimerDuration] = useState(30);
  const [teamError, setTeamError] = useState("");

  // Pack state
  const [customPacks, setCustomPacks] = useState<CardPack[]>([]);
  const [selectedPackIds, setSelectedPackIds] = useState<Set<string>>(
    new Set(["standaard"])
  );
  const [packError, setPackError] = useState("");

  // Navigation
  const [view, setView] = useState<View>("main");
  const [editingPack, setEditingPack] = useState<CardPack | undefined>();

  useEffect(() => {
    setCustomPacks(loadCustomPacks());
  }, []);

  const allPacks = [...BUILT_IN_PACKS, ...customPacks];

  // ─── Teams ────────────────────────────────────────────────

  function updateTeamName(id: string, name: string) {
    setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
    setTeamError("");
  }

  function addTeam() {
    if (teams.length >= 6) return;
    setTeams((prev) => [...prev, createTeam(`Team ${prev.length + 1}`)]);
  }

  function removeTeam(id: string) {
    if (teams.length <= 2) return;
    setTeams((prev) => prev.filter((t) => t.id !== id));
  }

  // ─── Packs ────────────────────────────────────────────────

  function togglePack(id: string) {
    setSelectedPackIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size === 1) return prev; // always keep ≥1
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setPackError("");
  }

  function openNewPack() {
    setEditingPack(undefined);
    setView("editPack");
  }

  function openEditPack(pack: CardPack) {
    setEditingPack(pack);
    setView("editPack");
  }

  function handleSavePack(pack: CardPack) {
    setCustomPacks((prev) => {
      const exists = prev.some((p) => p.id === pack.id);
      const updated = exists
        ? prev.map((p) => (p.id === pack.id ? pack : p))
        : [...prev, pack];
      saveCustomPacks(updated);
      return updated;
    });
    setSelectedPackIds((prev) => new Set([...prev, pack.id]));
    setView("main");
  }

  function deleteCustomPack(id: string) {
    setCustomPacks((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      saveCustomPacks(updated);
      return updated;
    });
    setSelectedPackIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      if (next.size === 0) next.add("standaard");
      return next;
    });
  }

  // ─── Confirm ──────────────────────────────────────────────

  function handleConfirm() {
    const trimmed = teams.map((t) => ({ ...t, name: t.name.trim() }));
    if (trimmed.some((t) => !t.name)) {
      setTeamError("Vul alle teamnamen in.");
      return;
    }
    const names = trimmed.map((t) => t.name.toLowerCase());
    if (new Set(names).size !== names.length) {
      setTeamError("Teamnamen moeten uniek zijn.");
      return;
    }

    const chosen = allPacks.filter((p) => selectedPackIds.has(p.id));
    if (chosen.length === 0) {
      setPackError("Kies minstens één woordenpakket.");
      return;
    }

    const cards = buildDeck(chosen);
    if (cards.length < 5) {
      setPackError("Het gekozen pakket heeft te weinig woorden.");
      return;
    }

    onConfirm(trimmed, targetScore, timerDuration, cards);
  }

  // ─── Sub-screen: pack editor ───────────────────────────────

  if (view === "editPack") {
    return (
      <PackEditor
        pack={editingPack}
        onSave={handleSavePack}
        onCancel={() => setView("main")}
      />
    );
  }

  // ─── Main setup screen ─────────────────────────────────────

  return (
    <div className="flex flex-col min-h-screen px-5 py-8 animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onBack}
          className="text-2xl p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Terug"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white">
          Spel instellen
        </h2>
      </div>

      <div className="flex-1 space-y-8 max-w-md mx-auto w-full">
        {/* Pack selection */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Woordenpakketten
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
            Selecteer één of meerdere pakketten — ze worden gecombineerd.
          </p>

          <div className="space-y-2">
            {allPacks.map((pack) => {
              const isSelected = selectedPackIds.has(pack.id);
              return (
                <div key={pack.id} className="flex items-center gap-2">
                  <button
                    onClick={() => togglePack(pack.id)}
                    className={[
                      "flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all",
                      isSelected
                        ? "bg-orange-50 dark:bg-orange-950/40 ring-2 ring-orange-400"
                        : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700",
                    ].join(" ")}
                  >
                    <span className="text-2xl flex-shrink-0">{pack.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-bold text-sm ${
                          isSelected
                            ? "text-orange-700 dark:text-orange-300"
                            : "text-gray-800 dark:text-gray-200"
                        }`}
                      >
                        {pack.name}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
                        {pack.description}
                      </p>
                    </div>
                    <span
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "bg-orange-500 border-orange-500 text-white"
                          : "border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {isSelected && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
                          <path
                            d="M2 6l3 3 5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>

                  {pack.isCustom && (
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => openEditPack(pack)}
                        className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-xl transition-colors"
                        aria-label="Bewerken"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => deleteCustomPack(pack.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors"
                        aria-label="Verwijderen"
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={openNewPack}
            className="mt-3 w-full py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600
                       text-gray-500 dark:text-gray-400 font-semibold hover:border-orange-400
                       hover:text-orange-500 transition-colors text-sm"
          >
            + Eigen pakket maken
          </button>

          {packError && (
            <p className="mt-2 text-sm text-red-500 font-medium">{packError}</p>
          )}
        </section>

        {/* Teams */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Teams
          </h3>
          <div className="space-y-3">
            {teams.map((team, i) => (
              <div key={team.id} className="flex items-center gap-3">
                <span className="text-xl w-8 text-center select-none">
                  {["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"][i] ?? "⚪"}
                </span>
                <input
                  type="text"
                  value={team.name}
                  onChange={(e) => updateTeamName(team.id, e.target.value)}
                  maxLength={20}
                  placeholder={`Team ${i + 1}`}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700
                             bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                             text-base font-semibold focus:outline-none focus:border-orange-400 transition-colors"
                />
                {teams.length > 2 && (
                  <button
                    onClick={() => removeTeam(team.id)}
                    className="text-xl text-gray-400 hover:text-red-500 transition-colors p-1"
                    aria-label="Team verwijderen"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {teams.length < 6 && (
            <button
              onClick={addTeam}
              className="mt-3 w-full py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600
                         text-gray-500 dark:text-gray-400 font-semibold hover:border-orange-400
                         hover:text-orange-500 transition-colors text-sm"
            >
              + Team toevoegen
            </button>
          )}

          {teamError && (
            <p className="mt-2 text-sm text-red-500 font-medium">{teamError}</p>
          )}
        </section>

        {/* Target Score */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Doelscore
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {SCORE_OPTIONS.map((score) => (
              <button
                key={score}
                onClick={() => setTargetScore(score)}
                className={[
                  "py-3 rounded-xl font-bold text-base transition-all",
                  targetScore === score
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700",
                ].join(" ")}
              >
                {score}
              </button>
            ))}
          </div>
        </section>

        {/* Timer */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Tijd per beurt
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {TIMER_OPTIONS.map((secs) => (
              <button
                key={secs}
                onClick={() => setTimerDuration(secs)}
                className={[
                  "py-3 rounded-xl font-bold text-base transition-all",
                  timerDuration === secs
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700",
                ].join(" ")}
              >
                {secs}s
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Confirm */}
      <div className="mt-8 max-w-md mx-auto w-full">
        <Button onClick={handleConfirm} fullWidth size="xl">
          🚀 Spel starten
        </Button>
      </div>
    </div>
  );
}
