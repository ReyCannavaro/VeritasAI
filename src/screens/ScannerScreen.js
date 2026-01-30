import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import veritasApi from '../api/veritasApi';

export default function ScannerScreen() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const response = await veritasApi.post('/scan-hoax', { text });
      setResult(response.data);

    } catch (error) {
      alert("Gagal koneksi ke server AI!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tempel berita atau pesan di sini:</Text>
      <TextInput
        style={styles.input}
        multiline
        numberOfLines={6}
        placeholder="Contoh: Link pendaftaran kuota gratis..."
        onChangeText={setText}
      />
      <TouchableOpacity style={styles.button} onPress={handleScan} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Periksa Kebenaran</Text>}
      </TouchableOpacity>

      {result && (
        <View style={[styles.resultCard, { borderColor: result.is_hoax ? COLORS.danger : COLORS.success }]}>
          <Text style={{ fontWeight: 'bold', color: result.is_hoax ? COLORS.danger : COLORS.success }}>
            HASIL: {result.label.toUpperCase()}
          </Text>
          <Text style={styles.confText}>Tingkat Kepercayaan: {Math.round(result.confidence * 100)}%</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.background },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: COLORS.primary },
  input: { backgroundColor: '#fff', borderRadius: 15, padding: 15, textAlignVertical: 'top', elevation: 2 },
  button: { backgroundColor: COLORS.secondary, padding: 15, borderRadius: 15, marginTop: 20, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  resultCard: { marginTop: 30, padding: 20, borderRadius: 15, backgroundColor: '#fff', borderLeftWidth: 8 },
  confText: { marginTop: 5, color: COLORS.gray }
});