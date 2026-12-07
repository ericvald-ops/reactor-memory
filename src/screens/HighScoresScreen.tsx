import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { loadScores } from '../storage';

type Props = NativeStackScreenProps<RootStackParamList, 'HighScores'>;

export default function HighScoresScreen({ navigation }: Props) {
  const [scores, setScores] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadScores()
        .then((list: any[]) => {
          console.log('Loaded scores:', list);
          setScores([...list].sort((a, b) => b.score - a.score));
        })
        .catch((e: unknown) => console.log('Load scores failed:', e));
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HIGH SCORES</Text>
      <FlatList
        data={scores}
        keyExtractor={(item, i) => String(item.id ?? i)}
        ListEmptyComponent={<Text style={styles.empty}>No scores yet. Go play!</Text>}
        renderItem={({ item, index }) => {
          const when = item.playedAt ?? item.date;
          return (
            <View style={styles.row}>
              <Text style={styles.rank}>{index + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.score}>{item.score}</Text>
                <Text style={styles.meta}>
                  {String(item.difficulty)}
                  {when ? ' · ' + new Date(when).toLocaleDateString() : ''}
                </Text>
              </View>
            </View>
          );
        }}
      />
      <Pressable style={styles.btn} onPress={() => navigation.goBack()}>
        <Text style={styles.btnText}>BACK</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0f1e', padding: 20 },
  title: { color: '#6cf', fontSize: 32, fontWeight: '800', textAlign: 'center', marginVertical: 16 },
  empty: { color: '#aaa', textAlign: 'center', marginTop: 40, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#16213a', borderRadius: 12, padding: 14, marginBottom: 10 },
  rank: { color: '#6cf', fontSize: 22, fontWeight: '700', width: 40 },
  score: { color: '#fff', fontSize: 22, fontWeight: '700' },
  meta: { color: '#9ab', fontSize: 13, marginTop: 2 },
  btn: { backgroundColor: '#305478', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});