import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { categoryFor } from '../data/categories';
import { Icon, Status } from './UI';
import { s } from '../theme';

type Props = {
  item: Equipment; onPress?: () => void; selected?: boolean;
  showChevron?: boolean; titleLines?: number; subtitleLines?: number;
};
export default function EquipmentRow({
  item, selected, onPress, showChevron, titleLines, subtitleLines
}: Props) {
  const content = <View style={[s.card, s.line, selected && s.active]}>
    <View style={[s.icon, styles.media]}>
      <Icon name={categoryFor(item.categoryId)?.icon ?? 'cube-outline'} />
    </View>
    <View style={styles.copy}>
      <Text style={s.bold} numberOfLines={titleLines ?? 1} ellipsizeMode="tail">{item.name}</Text>
      <Text style={s.muted} numberOfLines={subtitleLines ?? 2} ellipsizeMode="tail">{item.description}</Text>
      <Text style={s.muted}>{item.id} · Qty {item.quantity}</Text>
      <Status available={item.available} />
    </View>
    {showChevron && onPress ? <Icon name="chevron-forward" /> : null}
  </View>;
  return onPress ? <Pressable onPress={onPress} accessibilityRole="button"
    accessibilityState={{ selected: !!selected }}
    accessibilityLabel={[item.name, item.description, 'Quantity ' + item.quantity,
      item.available ? 'Available' : 'On hold'].join('. ')}
    style={({ pressed }) => pressed && s.pressed}>{content}</Pressable> : content;
}
const styles = StyleSheet.create({
  media: { flexShrink: 0 },
  copy: { gap: 5, flex: 1, minWidth: 0 },
});
