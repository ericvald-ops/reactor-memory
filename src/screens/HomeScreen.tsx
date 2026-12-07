import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { Difficulty, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const AVATAR_KEY = 'reactor_avatar_uri';

export default function HomeScreen({ navigation }: Props) {
  const [difficulty, setDifficulty] = useState(Difficulty.Normal);
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(AVATAR_KEY).then(uri => {
      if (uri) setAvatar(uri);
    });
  }, []);

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Camera permission needed', 'Allow camera access to set your avatar.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
      await AsyncStorage.setItem(AVATAR_KEY, uri);
    }
  };

  return (
    <View style={s.container}>
      <Pressable onPress={takePhoto} style={s.avatar}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={s.avatarImg} />
        ) : (
          <Text style={s.avatarHint}>TAP FOR{'\n'}PHOTO</Text>
        )}
      </Pressable>
      <Text style={s.title}>REACTOR MEMORY</Text>
      <View style={s.row}>
        {Object.values(Difficulty).map(d => (
          <Pressable key={d} onPress={() => setDifficulty(d)}
            style={[s.chip, difficulty === d && s.chipOn]}>
            <Text style={s.chipText}>{d}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={s.btn} onPress={() => navigation.navigate('Game', { difficulty })}>
        <Text style={s.btnText}>START</Text>
      </Pressable>
      <Pressable style={[s.btn, s.alt]} onPress={() => navigation.navigate('HighScores')}>
        <Text style={s.btnText}>HIGH SCORES</Text>
      </Pressable>
    </View>
  );
}

export const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1020', alignItems: 'center', justifyContent: 'center', padding: 24 },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 2, borderColor: '#7cf', backgroundColor: '#123', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: 16 },
  avatarImg: { width: 96, height: 96 },
  avatarHint: { color: '#7cf', fontSize: 11, textAlign: 'center', fontWeight: '700' },
  title: { color: '#7cf', fontSize: 32, fontWeight: '800', marginBottom: 32 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 32 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: '#456' },
  chipOn: { backgroundColor: '#27a', borderColor: '#7cf' },
  chipText: { color: '#fff' },
  btn: { backgroundColor: '#2a7', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 10, marginVertical: 8, minWidth: 220, alignItems: 'center' },
  alt: { backgroundColor: '#357' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});