import { useState } from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, categoryFor } from '../data/categories';
import type { Category } from '../models/equipment';
import { s } from '../theme';
import { Button, Icon } from './UI';

type Props = { value: string; onChange: (id: string) => void };
export default function CategoryPicker({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);
  function dismiss() {
    setVisible(false);
  }
  function choose(item: Category) {
    onChange(item.id);
    setVisible(false);
  }
  function option(item: Category) {
    const selected = item.id === value;
    return <Pressable accessibilityRole="button" accessibilityState={{ selected }}
      onPress={() => choose(item)} style={[s.card, s.line, selected && s.active]}>
      <Icon name={item.icon} /><Text style={s.bold}>{item.label}</Text>
    </Pressable>;
  }
  const label = categoryFor(value)?.label ?? 'Choose a category';
  return <View style={s.stack}>
    <Button secondary label={'Category · ' + label} onPress={() => setVisible(true)} />
    <Modal visible={visible} animationType="slide" onRequestClose={dismiss}>
      <SafeAreaView style={[s.surface, s.page]}>
        <Text style={s.heading}>Category</Text>
        <FlatList
          data={categories}
          keyExtractor={item => item.id}
          renderItem={({ item }) => option(item)}
        />
        <Button secondary label="Cancel" onPress={dismiss} />
      </SafeAreaView>
    </Modal>
  </View>;
}
