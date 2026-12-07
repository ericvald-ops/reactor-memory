export enum GamePhase { Idle = 'IDLE', Showing = 'SHOWING', Input = 'INPUT', Lost = 'LOST' }

export enum Difficulty {
  Easy = 'EASY',
  Normal = 'NORMAL',
  Hard = 'HARD',
  Impossible = 'IMPOSSIBLE',
}

export const FLASH_MS: Record<Difficulty, number> = {
  [Difficulty.Easy]: 800,
  [Difficulty.Normal]: 500,
  [Difficulty.Hard]: 150,
  [Difficulty.Impossible]: 90,
};

export interface ScoreEntry {
  id: string;
  score: number;
  difficulty: Difficulty;
  playedAt: string;
}

export type RootStackParamList = {
  Home: undefined;
  Game: { difficulty: Difficulty };
  Results: { score: number; difficulty: Difficulty };
  HighScores: undefined;
};