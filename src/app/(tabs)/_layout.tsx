import { Tabs } from 'expo-router';
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import { color } from '../../design/ui';

function tabIcon(source: ImageSourcePropType) {
  return function TabIcon({ focused }: { focused: boolean }) {
    return (
      <View style={[styles.iconSlot, focused && styles.activeIcon]}>
        <Image accessible={false} source={source} style={[styles.icon, { tintColor: focused ? color.green : color.muted }]} />
      </View>
    );
  };
}

const icons = {
  recipes: tabIcon(require('../../../assets/tab-icons/book.png')),
  pantry: tabIcon(require('../../../assets/tab-icons/cart.png')),
  community: tabIcon(require('../../../assets/tab-icons/handshake.png')),
  messages: tabIcon(require('../../../assets/tab-icons/message.png')),
  map: tabIcon(require('../../../assets/tab-icons/map.png')),
  settings: tabIcon(require('../../../assets/tab-icons/toggle-left.png')),
};

export default function MainTabs() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: color.paper },
        headerTintColor: color.ink,
        headerShadowVisible: false,
        tabBarActiveTintColor: color.green,
        tabBarInactiveTintColor: color.muted,
        tabBarStyle: styles.bar,
        tabBarLabelPosition: 'below-icon',
        tabBarLabel: ({ children, focused }) => (
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            numberOfLines={1}
            style={[styles.label, focused && styles.activeLabel]}
          >
            {children}
          </Text>
        ),
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen name="recipes/index" options={{ title: 'Recipes', headerShown: false, tabBarIcon: icons.recipes }} />
      <Tabs.Screen name="pantry/index" options={{ title: 'Pantry', headerShown: false, tabBarIcon: icons.pantry }} />
      <Tabs.Screen name="community/index" options={{ title: 'Community', headerShown: false, tabBarIcon: icons.community }} />
      <Tabs.Screen name="community/inbox" options={{ title: 'Messages', tabBarIcon: icons.messages }} />
      <Tabs.Screen name="map" options={{ title: 'Map', headerShown: false, tabBarIcon: icons.map }} />
      <Tabs.Screen name="preferences" options={{ title: 'Settings', headerShown: false, tabBarIcon: icons.settings }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: color.paper, borderTopColor: color.line },
  label: { width: '100%', color: color.muted, fontSize: 10, fontWeight: '600', textAlign: 'center' },
  activeLabel: { color: color.green },
  iconSlot: {
    width: 34,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIcon: { backgroundColor: color.pale },
  icon: { width: 21, height: 21 },
});
