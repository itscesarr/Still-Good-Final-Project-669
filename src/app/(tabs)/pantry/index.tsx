import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePantry } from '../../../pantry/PantryProvider';
import { Action, color, s } from '../../../community/ui';

const suggestions = ['Avocado', 'Eggs', 'Greek yogurt', 'Black beans'];

export default function Pantry() {
  const { ingredients, addIngredient, removeIngredient } = usePantry();
  const [draft, setDraft] = useState('');
  const save = () => { addIngredient(draft); setDraft(''); };

  return <SafeAreaView style={s.page} edges={['top', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.column, { gap: 18 }]}>
      <View style={[s.row, s.divider, { justifyContent: 'space-between', paddingVertical: 11 }]}>
        <Text style={s.wordmark}>Still Good</Text>
        <Text style={s.muted}>Your kitchen</Text>
      </View>
      <View style={{ gap: 7, paddingTop: 8 }}>
        <Text accessibilityRole="header" style={s.heading}>My pantry</Text>
        <Text style={s.body}>Add what you have and we’ll help turn it into something good.</Text>
      </View>
      <View style={{ gap: 10 }}>
        <Text style={s.label}>Add an ingredient</Text>
        <View style={s.addRow}>
          <TextInput accessibilityLabel="Ingredient name" value={draft} onChangeText={setDraft} onSubmitEditing={save}
            placeholder="e.g. zucchini" placeholderTextColor={color.muted} returnKeyType="done" style={[s.input, { flex: 1 }]} />
          <Action label="Add" primary onPress={save} />
        </View>
        <View style={s.row}>
          {suggestions.map(item => <Pressable key={item} accessibilityRole="button" onPress={() => addIngredient(item)} style={s.chip}>
            <Text style={s.chipText}>+ {item}</Text>
          </Pressable>)}
        </View>
      </View>
      <View style={[s.countCard, { gap: 3 }]}>
        <Text style={s.overline}>READY TO USE</Text>
        <Text style={s.count}>{ingredients.length} ingredients</Text>
        <Text style={s.muted}>This count powers your recipe recommendations.</Text>
      </View>
      <View style={{ gap: 10 }}>
        <Text style={s.label}>In your pantry</Text>
        <View style={s.row}>
          {ingredients.map(item => <Pressable key={item} accessibilityRole="button" accessibilityLabel={'Remove ' + item} onPress={() => removeIngredient(item)} style={s.ingredientChip}>
            <Text style={s.ingredientText}>{item}  ×</Text>
          </Pressable>)}
        </View>
      </View>
    </ScrollView>
  </SafeAreaView>;
}
