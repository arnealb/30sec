"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { CardPack, WordCard } from "@/types/game";

interface PackEditorProps {
  pack?: CardPack; // undefined = new pack
  onSave: (pack: CardPack) => void;
  onCancel: () => void;
}

function generateId() {
  return "custom-" + Math.random().toString(36).slice(2, 9);
}

const PACK_EMOJIS = ["✏️", "⭐", "🔥", "💡", "🎯", "🎲", "🤩", "🥳", "🌟", "🎪"];

/** Parse textarea: each non-empty line → 1 card of 5 words (comma-separated) */
function parseWords(raw: string): { cards: WordCard[]; errors: string[] } {
  const errors: string[] = [];
  let nextId = Date.now();
  const cards: WordCard[] = [];

  raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((line, i) => {
      const parts = line
        .split(",")
        .map((w) => w.trim())
        .filter(Boolean);
      if (parts.length !== 5) {
        errors.push(`Rij ${i + 1}: ${parts.length} woord(en) — moet er 5 zijn.`);
        return;
      }
      cards.push({ id: nextId++, words: parts as [string, string, string, string, string] });
    });

  return { cards, errors };
}

export function PackEditor({ pack, onSave, onCancel }: PackEditorProps) {
  const [name, setName] = useState(pack?.name ?? "");
  const [emoji, setEmoji] = useState(pack?.emoji ?? "✏️");
  const [rawText, setRawText] = useState(
    pack ? pack.cards.map((c) => c.words.join(", ")).join("\n") : ""
  );
  const [errors, setErrors] = useState<string[]>([]);

  function handleSave() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrors(["Geef je pakket een naam."]);
      return;
    }

    const { cards, errors: parseErrors } = parseWords(rawText);

    if (parseErrors.length > 0) {
      setErrors(parseErrors);
      return;
    }

    if (cards.length === 0) {
      setErrors(["Voeg minstens één kaart toe."]);
      return;
    }

    setErrors([]);
    onSave({
      id: pack?.id ?? generateId(),
      name: trimmedName,
      emoji,
      description: `${cards.length} kaarten`,
      isCustom: true,
      cards,
    });
  }

  const { cards: preview } = parseWords(rawText);
  const cardCount = preview.length;

  return (
    <div className="flex flex-col min-h-screen px-5 py-8 animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onCancel}
          className="text-2xl p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Annuleren"
        >
          ←
        </button>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white">
          {pack ? "Pakket bewerken" : "Nieuw pakket"}
        </h2>
      </div>

      <div className="flex-1 space-y-6 max-w-md mx-auto w-full">
        {/* Emoji picker */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Icoon
          </h3>
          <div className="flex gap-2 flex-wrap">
            {PACK_EMOJIS.map((e) => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className={[
                  "text-2xl w-12 h-12 rounded-xl transition-all",
                  emoji === e
                    ? "bg-orange-100 dark:bg-orange-950/50 ring-2 ring-orange-400 scale-110"
                    : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700",
                ].join(" ")}
              >
                {e}
              </button>
            ))}
          </div>
        </section>

        {/* Name */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
            Naam
          </h3>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            placeholder="bv. Familie-woorden, Werk-versie…"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       text-base font-semibold focus:outline-none focus:border-orange-400 transition-colors"
          />
        </section>

        {/* Words */}
        <section>
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Woorden
            </h3>
            {cardCount > 0 && (
              <span className="text-xs font-semibold text-orange-500">
                {cardCount} kaart{cardCount !== 1 ? "en" : ""}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">
            Elke regel = 1 kaart met 5 woorden, gescheiden door komma's.
          </p>

          <textarea
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setErrors([]);
            }}
            placeholder={
              "hond, kat, vis, vogel, konijn\nappel, banaan, peer, kers, pruim\npizza, pasta, sushi, friet, soep"
            }
            rows={10}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       text-sm font-mono focus:outline-none focus:border-orange-400 transition-colors
                       resize-none leading-relaxed"
          />

          {errors.length > 0 && (
            <div className="mt-2 space-y-1">
              {errors.map((err, i) => (
                <p key={i} className="text-xs text-red-500 font-medium">
                  {err}
                </p>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Actions */}
      <div className="mt-8 max-w-md mx-auto w-full space-y-3">
        <Button onClick={handleSave} fullWidth size="xl">
          💾 Opslaan
        </Button>
        <Button variant="ghost" size="md" fullWidth onClick={onCancel}>
          Annuleren
        </Button>
      </div>
    </div>
  );
}
