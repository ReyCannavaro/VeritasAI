import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../theme/colors';
import { MessageSquareQuote, CheckCircle2, AlertCircle } from 'lucide-react-native';
import veritasApi from '../api/veritasApi';

export default function EthicsScreen() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const response = await veritasApi.post('/analyze-sentiment', { text });
      setResult(response.data);

    } catch (error) {
      alert("Koneksi gagal! Pastikan server AI di laptop sudah jalan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.infoBox}>
        <MessageSquareQuote color={COLORS.primary} size={32} />
        <Text style={styles.infoTitle}>Ethical Tone Analysis</Text>
        <Text style={styles.infoSub}>Pastikan pesanmu sopan dan berintegritas sebelum dikirim.</Text>
      </View>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Tulis draf pesan atau komentar kamu di sini..."
        onChangeText={setText}
        value={text}
      />

      <TouchableOpacity style={styles.button} onPress={handleAnalyze} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Cek Kesantunan</Text>}
      </TouchableOpacity>

      {result && (
        <View style={[styles.resultCard, { backgroundColor: result.is_ethical ? '#ECFDF5' : '#FFF1F2' }]}>
          <View style={styles.resultHeader}>
            {result.is_ethical ? 
              <CheckCircle2 color={COLORS.success} size={24} /> : 
              <AlertCircle color={COLORS.danger} size={24} />
            }
            <Text style={[styles.resultLabel, { color: result.is_ethical ? COLORS.success : COLORS.danger }]}>
              {result.label === "Positif" ? "PESAN BERETIKA" : "PESAN KURANG SANTUN"}
            </Text>
          </View>
          <Text style={styles.suggestionText}>
            {result.is_ethical ? 
              "Bagus! Pesanmu menunjukkan karakter yang positif." : 
              "Pesanmu terdeteksi negatif. Coba gunakan kata-kata yang lebih halus."}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  infoBox: { alignItems: 'center', marginBottom: 20 },
  infoTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary, marginTop: 10 },
  infoSub: { textAlign: 'center', color: COLORS.gray, fontSize: 14, marginTop: 5 },
  input: { backgroundColor: '#fff', borderRadius: 15, padding: 15, height: 150, textAlignVertical: 'top', elevation: 2, fontSize: 16 },
  button: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 15, marginTop: 20, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  resultCard: { marginTop: 25, padding: 20, borderRadius: 20, borderStyle: 'dashed', borderWidth: 1, borderColor: COLORS.gray },
  resultHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  resultLabel: { fontWeight: 'bold', fontSize: 16, marginLeft: 10 },
  suggestionText: { color: '#475569', lineHeight: 20 }
});