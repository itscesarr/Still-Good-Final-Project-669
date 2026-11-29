import { Stack } from 'expo-router';
import { PreferencesProvider } from '../preferences/PreferencesProvider';
import { color } from '../design/ui';

export default function Layout() {
  return <PreferencesProvider><Stack screenOptions={{ headerTintColor: color.green, headerStyle: { backgroundColor: color.paper }, headerShadowVisible: false, contentStyle: { backgroundColor: color.paper } }}><Stack.Screen name="(tabs)" options={{ headerShown: false }} /><Stack.Screen name="community/chat/[postId]" options={{ title: 'Conversation' }} /></Stack></PreferencesProvider>;
}
