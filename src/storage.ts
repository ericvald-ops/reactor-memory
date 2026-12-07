import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScoreEntry } from './types';

const SCORES = 'scores';
const AVATAR = 'avatar';

export async function loadScores(): Promise<ScoreEntry[]> {
  return JSON.parse((await AsyncStorage.getItem(SCORES)) ?? '[]');
}

export async function addScore(entry: ScoreEntry) {
  const all = [...(await loadScores()), entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
  await AsyncStorage.setItem(SCORES, JSON.stringify(all));
}

export const loadAvatar = () => AsyncStorage.getItem(AVATAR);
export const saveAvatar = (uri: string) => AsyncStorage.setItem(AVATAR, uri);
