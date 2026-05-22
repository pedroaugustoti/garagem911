import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minha Garagem</Text>
      </View>
      <View style={styles.card}>
        <Ionicons name="bicycle" size={60} color="#F97316" />
        <Text style={styles.vehicleName}>Yamaha Factor 150</Text>
        <Text style={styles.vehicleInfo}>Placa: ABC-1234  |  Ano: 2024</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Odômetro</Text>
            <Text style={styles.statValue}>12.850 km</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Gasto Total</Text>
            <Text style={styles.statValue}>R$ 1.465</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, marginTop: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  card: {
    backgroundColor: '#1E1E1E', margin: 16, padding: 24, borderRadius: 16,
    alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  vehicleName: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  vehicleInfo: { color: '#888', marginTop: 5, marginBottom: 20 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-between', width: '100%',
    borderTopWidth: 1, borderTopColor: '#333', paddingTop: 20,
  },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { color: '#888', fontSize: 12, textTransform: 'uppercase' },
  statValue: { color: '#F97316', fontSize: 18, fontWeight: 'bold', marginTop: 5 },
});