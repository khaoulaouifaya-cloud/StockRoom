import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, Text, View } from 'react-native';
import { AppForm, AppFormField, ErrorMessage, SubmitButton } from '../components/forms';
import CategoryPicker from '../components/CategoryPicker';
import type { Values } from '../models/equipment';
import { categories } from '../data/categories';
import { s } from '../theme';

export const schema = Yup.object({
  name: Yup.string().trim().required('Name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(80, 'Name must be at most 80 characters'),
  quantity: Yup.string().required('Quantity is required')
    .matches(/^[1-9][0-9]{0,2}$/, 'Enter a whole number from 1 to 999'),
  categoryId: Yup.string().oneOf(categories.map(category => category.id), 'Choose a valid category')
    .required('Category is required'),
  description: Yup.string().max(300, 'Description must be at most 300 characters'),
  available: Yup.boolean().required(),
});

function Fields() {
  const { values, setFieldValue } = useFormikContext<Values>();
  return <>
    <AppFormField name="name" label="Name" />
    <AppFormField name="quantity" label="Quantity" keyboardType="number-pad" />
    <CategoryPicker value={values.categoryId} onChange={id => setFieldValue('categoryId', id)} />
    <ErrorMessage name="categoryId" />
    <AppFormField name="description" label="Description" multiline />
    <View style={s.line}>
      <Text style={[s.bold, s.fill]}>Available</Text>
      <Switch accessibilityLabel="Available" value={values.available}
        onValueChange={available => { void setFieldValue('available', available); }} />
    </View>
    <SubmitButton />
  </>;
}

type Props = { initial: Values; onSave: (values: Values) => void };
export default function EquipmentEditScreen({ initial, onSave }: Props) {
  return <ScrollView keyboardShouldPersistTaps="handled">
    <AppForm initial={initial} schema={schema} onSubmit={onSave}>
      <Fields />
    </AppForm>
  </ScrollView>;
}
