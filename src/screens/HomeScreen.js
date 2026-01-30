import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { ShieldCheck, User } from 'lucide-react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <User color={COLORS.white} size={40} />
        <View style={{marginLeft: 15}}>
          <Text style={styles.welcomeText}>Halo, Reyjuno!</Text>
          <Text style={styles.subText}>Digital Guardian Level 1</Text>
        </View>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.cardTitle}>Skor Integritas Digital</Text>
        <Text style={styles.scoreNumber}>85/100</Text>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, {width: '85%'}]} />
        </View>
        <Text style={styles.quote}>"Kebenaran adalah fondasi karakter."</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerCard: { backgroundColor: COLORS.primary, padding: 30, flexDirection: 'row', alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  welcomeText: { color: COLORS.white, fontSize: 20, fontWeight: 'bold' },
  subText: { color: '#BFDBFE', fontSize: 14 },
  scoreCard: { backgroundColor: COLORS.white, margin: 20, padding: 25, borderRadius: 20, elevation: 5, alignItems: 'center' },
  cardTitle: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  scoreNumber: { fontSize: 48, fontWeight: 'bold', color: COLORS.secondary, marginVertical: 10 },
  progressBarBg: { width: '100%', height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, marginBottom: 15 },
  progressBarFill: { height: 10, backgroundColor: COLORS.secondary, borderRadius: 5 },
  quote: { fontStyle: 'italic', color: COLORS.gray, textAlign: 'center' }
});