import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, FontSizes, BorderRadius } from '../constants/theme';
import { SCREENS } from '../constants';
import { RootStackParamList } from '../components/AppNavigator';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <Text style={styles.appName}>ConcreteCalc Pro</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
          <Text style={styles.description}>
            A professional concrete calculator for contractors, builders, and DIY homeowners.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.card}>
          <Text style={styles.privacyText}>
            This app does not collect any personal information. All calculations are performed locally on your device.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity
          style={styles.linkCard}
          onPress={() => Linking.openURL('mailto:jianhuiwu@qq.com')}
        >
          <Text style={styles.linkText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md },
  header: { marginBottom: Spacing.lg },
  backBtn: { marginBottom: Spacing.sm },
  backText: { fontSize: FontSizes.medium, color: Colors.primary, fontWeight: '600' },
  title: { fontSize: FontSizes.title, fontWeight: '700', color: Colors.text },
  section: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: FontSizes.medium, fontWeight: '600', color: Colors.textSecondary, marginBottom: Spacing.sm },
  card: { backgroundColor: Colors.surface, borderRadius: BorderRadius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  appName: { fontSize: FontSizes.large, fontWeight: '700', color: Colors.text, marginBottom: Spacing.xs },
  version: { fontSize: FontSizes.small, color: Colors.textSecondary, marginBottom: Spacing.sm },
  description: { fontSize: FontSizes.normal, color: Colors.textSecondary, lineHeight: 22 },
  privacyText: { fontSize: FontSizes.normal, color: Colors.textSecondary, lineHeight: 22 },
  linkCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, alignItems: 'center' },
  linkText: { fontSize: FontSizes.medium, color: Colors.primary, fontWeight: '600' },
});
