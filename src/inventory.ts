import { blank, type Equipment, type Values } from './models/equipment';

export function initialValues(item?: Equipment): Values {
  if (!item) return blank;
  return {
    name: item.name,
    quantity: String(item.quantity),
    categoryId: item.categoryId,
    description: item.description,
    available: item.available,
  };
}

export function save(items: Equipment[], values: Values, editId?: string): Equipment[] {
  const normalized = {
    name: values.name.trim(),
    quantity: Number(values.quantity),
    categoryId: values.categoryId,
    description: values.description,
    available: values.available,
  };

  if (editId) {
    if (!items.some(item => item.id === editId)) return items;
    return items.map(item => item.id === editId ? { ...item, ...normalized } : item);
  }

  const baseId = `IT-${Date.now().toString(36).toUpperCase()}`;
  let id = baseId;
  let suffix = 1;
  while (items.some(item => item.id === id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }

  return [...items, { id, ...normalized }];
}
