import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultCard } from '../components/ResultCard';

type ColumnScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Column'>;
};

export default function ColumnScreen({ navigation }: ColumnScreenProps) {
  const [diameter, setDiameter] = useState('');
  const [height, setHeight] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [result, setResult] = useState<{ cubicFeet: string; cubicYards: string } | null>(null);

  const calculate = () => {
    const d = parseFloat(diameter) || 0;
    const h = parseFloat(height) || 0;
    const q = parseInt(quantity) || 1;

    if (d > 0 && h > 0) {
      // Volume of cylinder = π * r² * h
      // r = d/2, convert diameter from inches to feet (d/12)
      const radiusFt = (d / 12) / 2;
      const heightFt = h / 12;
      const volumeCubicFeet = Math.PI * radiusFt * radiusFt * heightFt * q;
      const cubicYards = volumeCubicFeet / 27;

      setResult({
        cubicFeet: volumeCubicFeet.toFixed(2),
        cubicYards: cubicYards.toFixed(2),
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
        <Text style={styles.title}>Column Calculator</Text>
        <Text style={styles.subtitle}>Calculate concrete for cylindrical columns</Text>
      </View>

      <View style={styles.form}>
        <CalculatorInput
          label="Diameter"
          value={diameter}
          onChangeText={setDiameter}
          placeholder="12"
          unit="in"
        />
        <CalculatorInput
          label="Height"
          value={height}
          onChangeText={setHeight}
          placeholder="36"
          unit="in"
        />
        <CalculatorInput
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          placeholder="1"
          unit=""
        />

        <TouchableOpacity style={styles.calcButton} onPress={calculate} activeOpacity={0.8}>
          <Text style={styles.calcButtonText}>Calculate</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.results}>
            <ResultCard label="Volume (Cubic Feet)" value={result.cubicFeet} unit="ft³" />
            <ResultCard label="Volume (Cubic Yards)" value={result.cubicYards} unit="yd³" />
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
  calcButton: { backgroundColor: Colors.primary, borderRadius: BorderRadius.sm, padding: Spacing.md, alignItems: 'center', marginTop: Spacing.sm },
  calcButtonText: { color: Colors.surface, fontSize: FontSizes.medium, fontWeight: '700' },
  results: { marginTop: Spacing.lg },
});
