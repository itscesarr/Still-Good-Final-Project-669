import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, s } from '../../design/ui';
import { usePreferences } from '../../preferences/PreferencesProvider';

const allergies = ['Dairy / lactose', 'Soy', 'Eggs', 'Gluten', 'Peanuts', 'Tree nuts', 'Vegan'];
const mealGoals = ['Light meal', 'Protein packed', 'Quick to make', 'Budget-friendly', 'Family-sized'];

export default function PreferencesScreen() {
  const { preferences, setPreference } = usePreferences();
  const [custom, setCustom] = useState('');
  const toggle = (key: 'allergies' | 'mealGoals', item: string) => {
    const values = preferences[key];
    setPreference(key, values.includes(item) ? values.filter(value => value !== item) : [...values, item]);
  };
  const addCustom = () => {
    const item = custom.trim();
    if (item && !preferences.allergies.includes(item)) setPreference('allergies', [...preferences.allergies, item]);
    setCustom('');
  };
  return <SafeAreaView style={s.page} edges={['top', 'left', 'right']}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.column, { gap: 26, paddingTop: 16 }]}>
    <View style={{ gap: 7 }}><Text accessibilityRole="header" style={s.heading}>Preferences</Text><Text style={s.muted}>Use these to personalize recipe and food recommendations as they become available.</Text></View>
    <Section title="Dietary needs" description="We’ll avoid suggesting foods that conflict with these choices."><Chips items={allergies} selected={preferences.allergies} onToggle={item => toggle('allergies', item)} />
      <View style={s.row}><TextInput accessibilityLabel="Add another dietary need" value={custom} onChangeText={setCustom} onSubmitEditing={addCustom} placeholder="Add another" placeholderTextColor={color.muted} style={[s.input, { flex: 1 }]} /><Pressable accessibilityRole="button" onPress={addCustom} style={[s.action, s.quiet]}><Text style={[s.label, { color: color.green }]}>Add</Text></Pressable></View>
    </Section>
    <Section title="Meal preferences" description="Help us surface the meals that fit your day."><Chips items={mealGoals} selected={preferences.mealGoals} onToggle={item => toggle('mealGoals', item)} /></Section>
    <Section title="Privacy"><Setting label="Share my food with others" detail="Let nearby people see ingredient offers on the map." value={preferences.shareFood} onChange={value => setPreference('shareFood', value)} />
      <Setting label="Mask my location" detail="Show your food in an approximate area, not at your exact location." value={preferences.maskLocation} onChange={value => setPreference('maskLocation', value)} />
      <Setting label="Share my recipes with others" detail="Let the community discover your recipe posts." value={preferences.shareRecipes} onChange={value => setPreference('shareRecipes', value)} />
    </Section>
  </ScrollView></SafeAreaView>;
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) { return <View style={{ gap: 10 }}><Text style={s.title}>{title}</Text>{description ? <Text style={s.muted}>{description}</Text> : null}{children}</View>; }
function Chips({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (item: string) => void }) { return <View style={s.row}>{items.map(item => <Pressable key={item} accessibilityRole="checkbox" accessibilityState={{ checked: selected.includes(item) }} onPress={() => onToggle(item)} style={[s.action, selected.includes(item) ? s.primary : s.quiet]}><Text style={[s.label, { color: selected.includes(item) ? 'white' : color.green }]}>{item}</Text></Pressable>)}</View>; }
function Setting({ label, detail, value, onChange }: { label: string; detail: string; value: boolean; onChange: (value: boolean) => void }) { return <View style={[s.divider, { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 15 }]}><View style={{ flex: 1, gap: 3 }}><Text style={s.label}>{label}</Text><Text style={s.muted}>{detail}</Text></View><Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ false: color.line, true: color.green }} /></View>; }
