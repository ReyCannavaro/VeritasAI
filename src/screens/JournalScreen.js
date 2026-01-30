import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { History, ShieldCheck, ShieldAlert } from 'lucide-react-native';

const MOCK_DATA = [
  { id: '1', text: 'Pendaftaran kuota 100GB...', type: 'Hoax', date: '23 Jan, 22:00' },
  { id: '2', text: 'Tugasnya banyak banget pusing...', type: 'Negatif', date: '23 Jan, 21:45' },
  { id: '3', text: 'Terima kasih atas bantuannya pak...', type: 'Positif', date: '22 Jan, 10:00' },
];

export default function JournalScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.iconCircle}>
        {item.type === 'Hoax' || item.type === 'Negatif' ? 
          <ShieldAlert color={COLORS.danger} size={20} /> : 
          <ShieldCheck color={COLORS.success} size={20} />
        }
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemText} numberOfLines={1}>{item.text}</Text>
        <Text style={styles.itemDate}>{item.date} • {item.type}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <History color={COLORS.white} size={24} />
        <Text style={styles.headerTitle}>Reflection Journal</Text>
      </View>
      
      <FlatList
        data={MOCK_DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 50}}>Belum ada riwayat aktivitas.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, padding: 20, flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: COLORS.white, fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
  itemCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 12, elevation: 2 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
  itemContent: { marginLeft: 15, flex: 1 },
  itemText: { fontSize: 15, fontWeight: '600', color: COLORS.primary },
  itemDate: { fontSize: 12, color: COLORS.gray, marginTop: 2 }
});