import { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { Difficulty, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

const CELLS = 16;

function flashMs(d: Difficulty): number {
  const name = String(d).toLowerCase();
  if (name.includes('imp')) return 180;
  if (name.includes('hard')) return 300;
  if (name.includes('easy')) return 700;
  return 480;
}

type Phase = 'showing' | 'input';

export default function GameScreen({ navigation, route }: Props) {
  const { difficulty } = route.params;
  const speed = flashMs(difficulty);

  const [sequence, setSequence] = useState<number[]>([Math.floor(Math.random() * CELLS)]);
  const [phase, setPhase] = useState<Phase>('showing');
  const [lit, setLit] = useState<number | null>(null);
  const [inputIdx, setInputIdx] = useState(0);
  const [hints, setHints] = useState(2);
  const [message, setMessage] = useState('Watch...');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const lastTap = useRef(0);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const playSequence = useCallback((seq: number[]) => {
    clearTimers();
    setPhase('showing');
    setMessage('Watch...');
    setInputIdx(0);
    seq.forEach((cell, i) => {
      timers.current.push(setTimeout(() => setLit(cell), 600 + i * speed * 1.6));
      timers.current.push(setTimeout(() => setLit(null), 600 + i * speed * 1.6 + speed));
    });
    timers.current.push(
      setTimeout(() => {
        setPhase('input');
        setMessage('Your turn');
      }, 600 + seq.length * speed * 1.6),
    );
  }, [speed]);

  useEffect(() => {
    playSequence(sequence);
    return clearTimers;
  }, [sequence, playSequence]);

  const onCell = (i: number) => {
    if (phase !== 'input') return;
    if (i === sequence[inputIdx]) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setLit(i);
      setTimeout(() => setLit(null), 120);
      if (inputIdx + 1 === sequence.length) {
        setPhase('showing');
        setMessage('Nice!');
        setTimeout(() => setSequence(prev => [...prev, Math.floor(Math.random() * CELLS)]), 700);
      } else {
        setInputIdx(inputIdx + 1);
      }
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      clearTimers();
      navigation.replace('Results', { score: sequence.length - 1, difficulty } as any);
    }
  };

  const onReplay = () => {
    const now = Date.now();
    if (now - lastTap.current < 350) {
      lastTap.current = 0;
      if (hints > 0 && phase === 'input') {
        setHints(hints - 1);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        playSequence(sequence);
      }
    } else {
      lastTap.current = now;
    }
  };

  return (
    <View style={s.container}>
      <Text style={s.round}>Round {sequence.length}</Text>
      <Text style={s.msg}>{message}</Text>
      <View style={s.grid}>
        {Array.from({ length: CELLS }, (_, i) => (
          <Pressable key={i} onPress={() => onCell(i)} style={[s.cell, lit === i && s.cellOn]} />
        ))}
      </View>
      <Pressable style={s.replay} onPress={onReplay}>
        <Text style={s.replayText}>DOUBLE-TAP TO REPLAY</Text>
        <Text style={s.hints}>Hints left: {hints}</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1020', alignItems: 'center', justifyContent: 'center', padding: 16 },
  round: { color: '#7cf', fontSize: 28, fontWeight: '800' },
  msg: { color: '#fff', fontSize: 16, marginBottom: 20 },
  grid: { width: 320, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { width: 72, height: 72, borderRadius: 10, backgroundColor: '#1a2540', borderWidth: 1, borderColor: '#345' },
  cellOn: { backgroundColor: '#4f8', borderColor: '#fff' },
  replay: { marginTop: 28, padding: 14, borderRadius: 10, backgroundColor: '#357', alignItems: 'center' },
  replayText: { color: '#fff', fontWeight: '700' },
  hints: { color: '#9bd', marginTop: 4 },
});