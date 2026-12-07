import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/types';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import HighScoresScreen from './src/screens/HighScoresScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#0b1020' }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Reactor Memory' }} />
        <Stack.Screen name="Game" component={GameScreen} options={{ headerBackVisible: false }} />
        <Stack.Screen name="Results" component={ResultsScreen} options={{ headerBackVisible: false }} />
        <Stack.Screen name="HighScores" component={HighScoresScreen} options={{ title: 'High Scores' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}