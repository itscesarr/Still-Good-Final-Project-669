import { Stack } from 'expo-router';
import { PreferencesProvider } from '../preferences/PreferencesProvider';
import { BoardProvider } from '../community/BoardProvider';
import { PantryProvider } from '../pantry/PantryProvider';
import { color } from '../design/ui';

export default function Layout() {
  return <BoardProvider><PantryProvider><PreferencesProvider><Stack screenOptions={{ headerTintColor: color.green, headerStyle: { backgroundColor: color.paper }, headerShadowVisible: false, contentStyle: { backgroundColor: color.paper } }}>
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="community/new" options={{ title: 'New post' }} />
    <Stack.Screen name="community/chat/[postId]" options={{ title: 'Conversation' }} />
  </Stack></PreferencesProvider></PantryProvider></BoardProvider>;
}
