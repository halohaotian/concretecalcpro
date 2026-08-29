import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultCard } from '../components/ResultCard';

type BagsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Bags'>;
};

const BAG_SIZES = [
  { label: '60 lb', cubicFeet: 0.45 },
  { label: '80 lb', cubicFeet: 0.6 },
];

export default function BagsScreen({ navigation }: BagsScreenProps) {
  const [cubicFeet, setCubicFeet] = useState('');
  const [bagSize, setBagSize] = useState('80');
  const [result, setResult] = useState<{ bags60: string; bags80: string } | null>(null);

  const calculate = () => {
    const cf = parseFloat(cubicFeet) || 0;

    if (cf > 0) {
      const bags60 = Math.ceil(cf / 0.45);
      const bags80 = Math.ceil(cf / 0.6);

      setResult({
        bags60: bags60.toString(),
        bags80: bags80.toString(),
      });
    } else {
      setResult(null);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Bag Calculator</Text>
        <Text style={styles.subtitle}>Calculate pre-mixed concrete bags needed</Text>
      </View>

      <View style={styles.form}>
        <CalculatorInput
          label="Volume (Cubic Feet)"
          value={cubicFeet}
          onChangeText={setCubicFeet}
          placeholder="0"
          unit="ft³"
        />

        <Text style={styles.sectionLabel}>Or enter cubic yards and convert:</Text>
        <TouchableOpacity
          style={styles.calcButton}
          onPress={calculate}
          activeOpacity={0.8}
        >
          <Text style={styles.calcButtonText}>Calculate Bags</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.results}>
            <ResultCard label="60 lb Bags Needed" value={result.bags60} unit="bags" />
            <ResultCard label="80 lb Bags Needed" value={result.bags80} unit="bags" />
            <Text style={styles.note}>Note: Add 10-15% for waste and settling</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md },
  header: { marginBottom: Spacing.lg },
  backBtn: { marginBottom: Spacing.sm, padding: Spacing.md, marginLeft: -Spacing.md },
  backText: { fontSize: FontSizes.medium, color: Colors.primary, fontWeight: '600' },
  title: { fontSize: FontSizes.title, fontWeight: '700', color: Colors.text, marginBottom: Spacing.xs },
  subtitle: { fontSize: FontSizes.normal, color: Colors.textSecondary },
  form: { backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  sectionLabel: { fontSize: FontSizes.medium, color: Colors.textSecondary, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  calcButton: { backgroundColor: Colors.primary, borderRadius: BorderRadius.sm, padding: Spacing.md, alignItems: 'center', marginTop: Spacing.sm },
  calcButtonText: { color: Colors.surface, fontSize: FontSizes.medium, fontWeight: '700' },
  results: { marginTop: Spacing.lg },
  note: { fontSize: FontSizes.small, color: Colors.textSecondary, marginTop: Spacing.sm, textAlign: 'center' },
});
