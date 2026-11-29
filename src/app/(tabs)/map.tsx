import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { initialRegion, mapItems, type MapItem } from '../../map/data';
import { Action, color, s } from '../../design/ui';
import { usePreferences } from '../../preferences/PreferencesProvider';

type Filter = 'All' | 'Food nearby' | 'Community resources';
const filters: Filter[] = ['All', 'Food nearby', 'Community resources'];
const markerColor = (type: MapItem['type']) => type === 'resource' ? color.clay : color.green;

export default function MapScreen() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<MapItem>(mapItems[0]);
  const { preferences } = usePreferences();
  const items = useMemo(() => mapItems.filter(item => filter === 'All' || (filter === 'Community resources' ? item.type === 'resource' : item.type !== 'resource')),
    [filter]);
  // This setting controls whether the viewer's future offers are published; it should
  // never hide food shared by other community members from the viewer.
  const visible = items;
  function select(item: MapItem) { setSelected(item); }

  return <SafeAreaView style={s.page} edges={['top', 'left', 'right']}>
    <View style={[s.column, { flex: 1, paddingHorizontal: 0, paddingBottom: 0 }]}> 
      <View style={{ paddingHorizontal: 22, paddingTop: 14, gap: 8 }}>
        <Text accessibilityRole="header" style={s.heading}>Around you</Text>
        <Text style={s.muted}>Meals, ingredient offers, and places to find or donate food.</Text>
        {preferences.maskLocation && <Text style={[s.muted, { color: color.clay }]}>Your location is masked. Pins show approximate areas.</Text>}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 22, paddingVertical: 14, gap: 8 }}>
        {filters.map(item => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: filter === item }} onPress={() => setFilter(item)}
          style={[s.action, filter === item ? s.primary : s.quiet]}><Text style={[s.label, { color: filter === item ? 'white' : color.green }]}>{item}</Text></Pressable>)}
      </ScrollView>
      {Platform.OS === 'web' ? <ScrollView contentContainerStyle={{ paddingHorizontal: 22, gap: 10 }}>
        <Text style={s.muted}>Map pins are available in the iOS and Android app. Browse nearby places below.</Text>
        {visible.map(item => <PlaceRow key={item.id} item={item} selected={selected.id === item.id} onPress={() => select(item)} />)}
      </ScrollView> : <MapView style={{ flex: 1, minHeight: 260 }} initialRegion={initialRegion} onPress={() => undefined}>
        {visible.map(item => <Marker key={item.id} coordinate={item.coordinate} title={item.title} description={item.subtitle} pinColor={markerColor(item.type)} onPress={() => select(item)} />)}
      </MapView>}
      <View style={{ margin: 14, padding: 16, borderRadius: 12, backgroundColor: selected.type === 'resource' ? '#F4E5DF' : color.pale, gap: 6 }}>
        <Text style={[s.label, { color: selected.type === 'resource' ? color.clay : color.green }]}>{selected.type === 'resource' ? 'Community resource' : selected.type === 'meal' ? 'Meal nearby' : 'Ingredient offer'}</Text>
        <Text style={s.title}>{selected.title}</Text><Text style={s.body}>{selected.subtitle}</Text>
        {selected.postId ? <Action primary label={selected.action} onPress={() => router.push({ pathname: '/community/chat/[postId]', params: { postId: selected.postId } })} />
          : <Text style={s.muted}>Contact this organization directly to confirm availability and hours.</Text>}
      </View>
    </View>
  </SafeAreaView>;
}

function PlaceRow({ item, selected, onPress }: { item: MapItem; selected: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={[s.divider, { paddingVertical: 12, gap: 3 }]}>
    <Text style={s.label}>{item.title}</Text><Text style={s.muted}>{item.subtitle}</Text>
  </Pressable>;
}
