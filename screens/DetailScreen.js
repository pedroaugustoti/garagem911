import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailScreen({ route }) {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.detailCard}>
        <View style={styles.detailHeader}>
          <Ionicons name="receipt" size={40} color="#F97316" />
          <Text style={styles.detailTitle}>{service.service}</Text>
        </View>
        
        <View style={styles.detailDivider} />
        
        <Text style={styles.detailLabel}>Data do Serviço</Text>
        <Text style={styles.detailValue}>{service.date}</Text>

        <Text style={styles.detailLabel}>Quilometragem</Text>
        <Text style={styles.detailValue}>{service.km}</Text>

        <Text style={styles.detailLabel}>Custo</Text>
        <Text style={styles.detailValue}>{service.cost}</Text>

        <Text style={styles.detailLabel}>Descrição do Serviço</Text>
        <Text style={styles.detailValue}>{service.details}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  detailCard: { backgroundColor: '#1E1E1E', margin: 16, padding: 24, borderRadius: 16 },
  detailHeader: { alignItems: 'center', marginBottom: 20 },
  detailTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginTop: 12 },
  detailDivider: { height: 1, backgroundColor: '#333', marginBottom: 20 },
  detailLabel: { color: '#888', fontSize: 12, textTransform: 'uppercase', marginBottom: 4 },
  detailValue: { color: '#fff', fontSize: 16, marginBottom: 20, fontWeight: '500' },
});