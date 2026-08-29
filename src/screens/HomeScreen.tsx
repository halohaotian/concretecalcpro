import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const tools = [
  {
    key: SCREENS.SLAB,
    title: 'Slab Calculator',
    subtitle: 'Rectangular concrete volume',
    icon: '🔲',
  },
  {
    key: SCREENS.FOOTING,
    title: 'Footing Calculator',
    subtitle: 'Foundation footings',
    icon: '🏗️',
  },
  {
    key: SCREENS.COLUMN,
    title: 'Column Calculator',
    subtitle: 'Cylindrical columns',
    icon: '🏛️',
  },
  {
    key: SCREENS.STAIRS,
    title: 'Stairs Calculator',
    subtitle: 'Step-by-step stairs',
    icon: '📐',
  },
  {
    key: SCREENS.BAGS,
    title: 'Bag Calculator',
    subtitle: 'Pre-mixed bags needed',
    icon: '📦',
  },
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>ConcreteCalc Pro</Text>
        <Text style={styles.subtitle}>Precise concrete calculations</Text>
      </View>

      <View style={styles.tools}>
        {tools.map((tool) => (
          <TouchableOpacity
            key={tool.key}
            style={styles.card}
            onPress={() => navigation.navigate(tool.key)}
            activeOpacity={0.7}
          >
            <Text style={styles.cardIcon}>{tool.icon}</Text>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{tool.title}</Text>
              <Text style={styles.cardSubtitle}>{tool.subtitle}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.settingsBtn}
        onPress={() => navigation.navigate(SCREENS.SETTINGS)}
      >
        <Text style={styles.settingsText}>Settings</Text>
      </TouchableOpacity>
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
    paddingTop: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: FontSizes.headline,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.normal,
    color: Colors.textSecondary,
  },
  tools: {
    gap: Spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: FontSizes.large,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
  },
  arrow: {
    fontSize: 24,
    color: Colors.textSecondary,
    fontWeight: '300',
  },
  settingsBtn: {
    marginTop: Spacing.xl,
    alignItems: 'center',
    padding: Spacing.sm,
  },
  settingsText: {
    fontSize: FontSizes.medium,
    color: Colors.textSecondary,
  },
});
