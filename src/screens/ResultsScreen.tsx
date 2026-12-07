import { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { addScore } from '../storage';
import { s } from './HomeScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

const ROAST_URLS = [
  'https://evilinsult.com/generate_insult.php?lang=en&type=json',
  'https://insult.mattbas.org/api/insult.json',
];

const LOCAL_ROASTS = [
  "You're the reason shampoo has instructions on the bottle.",
  'Your WiFi password is probably password123, and even that is too smart for you.',
  'If common sense was a currency, you would owe money.',
  'You have the personality of a loading screen that never finishes.',
  "I'd roast you, but my mom told me not to burn trash.",
  'You are proof that evolution occasionally takes a coffee break.',
  'Your search history is a cry for help the internet refuses to answer.',
  'Somewhere a village is missing its idiot, and you are on vacation.',
  "You're not stupid, you just have bad luck thinking.",
  'Your group chat mutes you, and then mutes the mute notification.',
  'You have a face for radio and a voice for silent films.',
  'Even your autocorrect gives up on you.',
  'You bring everyone so much joy when you leave the room.',
  "Your best quality is that you're consistently disappointing.",
  'You are the human version of a "low battery" notification.',
];

function decodeHtml(text: string): string {
  return text
    .replace(/&#0?39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');
}

async function fetchRoast(): Promise<string> {
  const local = LOCAL_ROASTS[Math.floor(Math.random() * LOCAL_ROASTS.length)];
  if (Math.random() < 0.3) return local;
  for (const url of ROAST_URLS) {
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data && typeof data.insult === 'string' && data.insult.length > 0) {
        return decodeHtml(data.insult);
      }
    } catch (e) {
      console.log('Roast fetch failed:', url, e);
    }
  }
  return local;
}

export default function ResultsScreen({ navigation, route }: Props) {
  const { score, difficulty } = route.params;
  const [roast, setRoast] = useState<string | null>(null);

  useEffect(() => {
    addScore({ id: String(Date.now()), score, difficulty, playedAt: new Date().toISOString() });
    fetchRoast().then(setRoast);
  }, []);

  return (
    <View style={s.container}>
      <Text style={s.title}>GAME OVER</Text>
      <Text style={{ color: '#fff', fontSize: 24, marginBottom: 24 }}>
        Score: {score} ({difficulty})
      </Text>
      <View style={{ marginBottom: 24, minHeight: 60 }}>
        <Text style={{ color: '#f96', fontSize: 16, textAlign: 'center' }}>
          {roast ?? 'Loading your roast...'}
        </Text>
      </View>
      <Pressable style={s.btn} onPress={() => navigation.replace('Game', { difficulty })}>
        <Text style={s.btnText}>PLAY AGAIN</Text>
      </Pressable>
      <Pressable style={[s.btn, s.alt]} onPress={() => navigation.popToTop()}>
        <Text style={s.btnText}>HOME</Text>
      </Pressable>
    </View>
  );
}