import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';
import { CalculatorInput } from '../components/CalculatorInput';
import { ResultCard } from '../components/ResultCard';

type SlabScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Slab'>;
};

export default function SlabScreen({ navigation }: SlabScreenProps) {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [depth, setDepth] = useState('');
  const [result, setResult] = useState<{ cubicFeet: string; cubicYards: string; cubicMeters: string } | null>(null);

  const calculate = () => {
    const l = parseFloat(length) || 0;
    const w = parseFloat(width) || 0;
    const d = parseFloat(depth) || 0;

    if (l > 0 && w > 0 && d > 0) {
      // Volume in cubic feet (depth is in inches, convert to feet)
      const cubicFeet = l * w * (d / 12);
      const cubicYards = cubicFeet / 27;
      const cubicMeters = cubicFeet * 0.0283168;

      setResult({
        cubicFeet: cubicFeet.toFixed(2),
        cubicYards: cubicYards.toFixed(2),
        cubicMeters: cubicMeters.toFixed(3),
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
        <Text style={styles.title}>Slab Calculator</Text>
        <Text style={styles.subtitle}>Calculate concrete volume for rectangular slabs</Text>
      </View>

      <View style={styles.form}>
        <CalculatorInput
          label="Length"
          value={length}
          onChangeText={setLength}
          unit="ft"
        />
        <CalculatorInput
          label="Width"
          value={width}
          onChangeText={setWidth}
          unit="ft"
        />
        <CalculatorInput
          label="Depth/Thickness"
          value={depth}
          onChangeText={setDepth}
          placeholder="4"
          unit="in"
        />

        <TouchableOpacity style={styles.calcButton} onPress={calculate} activeOpacity={0.8}>
          <Text style={styles.calcButtonText}>Calculate</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.results}>
            <ResultCard label="Volume (Cubic Feet)" value={result.cubicFeet} unit="ft³" />
            <ResultCard label="Volume (Cubic Yards)" value={result.cubicYards} unit="yd³" />
            <ResultCard label="Volume (Cubic Meters)" value={result.cubicMeters} unit="m³" />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  backBtn: { padding: Spacing.md, marginLeft: -Spacing.md,
    marginBottom: Spacing.sm,
  },
  backText: {
    fontSize: FontSizes.medium,
    color: Colors.primary,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.normal,
    color: Colors.textSecondary,
  },
  form: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  calcButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  calcButtonText: {
    color: Colors.surface,
    fontSize: FontSizes.medium,
    fontWeight: '700',
  },
  results: {
    marginTop: Spacing.lg,
  },
});
