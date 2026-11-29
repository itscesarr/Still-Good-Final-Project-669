import { Tabs } from 'expo-router';
import { color } from '../../design/ui';

export default function MainTabs() {
  return <Tabs screenOptions={{ headerStyle: { backgroundColor: color.paper }, headerTintColor: color.ink, headerShadowVisible: false, tabBarActiveTintColor: color.green, tabBarActiveBackgroundColor: color.pale, tabBarInactiveTintColor: color.muted, tabBarStyle: { backgroundColor: color.paper, borderTopColor: color.line }, tabBarIconStyle: { display: 'none' }, tabBarLabelStyle: { fontSize: 15, fontWeight: '600' }, tabBarHideOnKeyboard: true }}>
    <Tabs.Screen name="map" options={{ title: 'Map', headerShown: false }} />
    <Tabs.Screen name="preferences" options={{ title: 'Preferences' }} />
  </Tabs>;
}
