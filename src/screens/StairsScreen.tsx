import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultCard } from '../components/ResultCard';

type StairsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Stairs'>;
};

export default function StairsScreen({ navigation }: StairsScreenProps) {
  const [width, setWidth] = useState('');
  const [rise, setRise] = useState('');
  const [run, setRun] = useState('');
  const [steps, setSteps] = useState('');
  const [result, setResult] = useState<{ cubicFeet: string; cubicYards: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(width) || 0;
    const riseVal = parseFloat(rise) || 0;
    const runVal = parseFloat(run) || 0;
    const s = parseInt(steps) || 0;

    if (w > 0 && riseVal > 0 && runVal > 0 && s > 0) {
      // Total run = steps * run per step
      // Average height = (steps * rise) / 2 (triangular approximation)
      // Simplified: each step is a rectangular prism
      // Volume = width * (steps * rise/12 in feet) * (steps * run/12 in feet)
      const riseFt = (s * riseVal) / 12;
      const runFt = (s * runVal) / 12;
      const cubicFeet = w * riseFt * runFt;
      const cubicYards = cubicFeet / 27;

      setResult({
        cubicFeet: cubicFeet.toFixed(2),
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
        <Text style={styles.title}>Stairs Calculator</Text>
        <Text style={styles.subtitle}>Calculate concrete for step-by-step stairs</Text>
      </View>

      <View style={styles.form}>
        <CalculatorInput
          label="Stair Width"
          value={width}
          onChangeText={setWidth}
          placeholder="36"
          unit="in"
        />
        <CalculatorInput
          label="Rise per Step"
          value={rise}
          onChangeText={setRise}
          placeholder="7"
          unit="in"
        />
        <CalculatorInput
          label="Run per Step"
          value={run}
          onChangeText={setRun}
          placeholder="11"
          unit="in"
        />
        <CalculatorInput
          label="Number of Steps"
          value={steps}
          onChangeText={setSteps}
          placeholder="5"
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
