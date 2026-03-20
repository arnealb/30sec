export interface Team {
  id: string;
  name: string;
  score: number;
}

export interface WordCard {
  id: number;
  words: [string, string, string, string, string];
}

export type GamePhase =
  | "home"
  | "setup"
  | "turn-start"
  | "playing"
  | "end-of-turn"
  | "win";

export interface GameState {
  phase: GamePhase;
  teams: Team[];
  currentTeamIndex: number;
  targetScore: number;
  timerDuration: number;
  deck: WordCard[];
  deckIndex: number;
  currentGuessed: [boolean, boolean, boolean, boolean, boolean];
  lastTurnScore: number;
  darkMode: boolean;
  roundNumber: number;
}

export interface TurnResult {
  guessedCount: number;
  teamName: string;
  newScore: number;
}

export interface CardPack {
  id: string;
  name: string;
  emoji: string;
  description: string;
  isCustom?: boolean;
  cards: WordCard[];
}
