import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { usePantry } from '../../../pantry/PantryProvider';
import { Action, color, s } from '../../../community/ui';

type Recipe = { title: string; time: string; description: string; needs: string[] };
const recipes: Recipe[] = [
  { title: 'Lemony chickpea rice bowl', time: '20 min', description: 'Warm brown rice with crisp spinach, burst tomatoes, and bright lemon.', needs: [] },
  { title: 'Creamy tomato skillet', time: '25 min', description: 'A simple weeknight skillet built around your tomatoes and greens.', needs: ['Garlic', 'Eggs'] },
  { title: 'Crispy chickpea salad', time: '15 min', description: 'Fresh, filling, and designed to use up the last of your spinach.', needs: ['Cucumber'] },
];

export default function Recipes() {
  const { ingredients } = usePantry();
  const [suggested, setSuggested] = useState(false);
  const [selected, setSelected] = useState<Recipe | null>(null);
  const visible = suggested ? recipes : recipes.slice(0, 1);

  return <SafeAreaView style={s.page} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={[s.column, { gap: 18 }]}>
      <View style={[s.row, s.divider, { justifyContent: 'space-between', paddingVertical: 11 }]}>
        <Text style={s.wordmark}>Still Good</Text>
        <Text style={s.muted}>Cook with what’s here</Text>
      </View>
      <View style={{ gap: 8, paddingTop: 8 }}>
        <Text accessibilityRole="header" style={s.heading}>Recipes for your pantry</Text>
        <Text style={s.body}>Less waste, more dinner.</Text>
      </View>
      <View style={s.countCard}>
        <Text style={s.overline}>YOUR PANTRY</Text>
        <Text style={s.count}>{ingredients.length} ingredients</Text>
        <View style={[s.row, { marginTop: 8 }]}>
          {ingredients.slice(0, 4).map(item => <Text key={item} style={s.miniChip}>{item}</Text>)}
          {ingredients.length > 4 && <Text style={s.miniChip}>+{ingredients.length - 4}</Text>}
        </View>
      </View>
      <Action primary label={suggested ? 'Suggestions refreshed' : '✨ Suggest recipes for me'} onPress={() => setSuggested(true)} />
      {suggested && <Text style={[s.muted, { marginTop: -9 }]}>Matched to the ingredients you’ve saved.</Text>}
      <View style={{ gap: 12 }}>
        <Text style={s.label}>{suggested ? 'Best matches' : 'A good place to start'}</Text>
        {visible.map(recipe => <Pressable key={recipe.title} accessibilityRole="button" onPress={() => setSelected(selected?.title === recipe.title ? null : recipe)} style={s.recipeCard}>
          <View style={[s.row, { justifyContent: 'space-between' }]}><Text style={s.overline}>PANTRY MATCH</Text><Text style={s.muted}>{recipe.time}</Text></View>
          <Text style={s.title}>{recipe.title}</Text>
          <Text style={s.body}>{recipe.description}</Text>
          {recipe.needs.length === 0 ? <Text style={s.match}>✓ You have everything</Text> : <Text style={s.missing}>Needs {recipe.needs.join(' + ')}</Text>}
          {selected?.title === recipe.title && <View style={s.detailArea}>
            <Text style={s.label}>Simple next step</Text>
            <Text style={s.muted}>Gather your pantry items, then sauté or toss everything together to taste.</Text>
            {recipe.needs.map(item => <Action key={item} label={'Find ' + item + ' nearby'} onPress={() => router.push({ pathname: '/community', params: { ingredient: item } })} />)}
          </View>}
        </Pressable>)}
      </View>
    </ScrollView>
  </SafeAreaView>;
}
