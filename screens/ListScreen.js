import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Mock de dados da manutenção
const maintenanceData = [
  { id: '1', service: 'Troca de Óleo (Motul 10w40)', date: '15/05/2026', km: '12.500 km', cost: 'R$ 85,00', details: 'Troca de óleo sintético e filtro de óleo original.' },
  { id: '2', service: 'Ajuste e Lubrificação da Corrente', date: '01/05/2026', km: '12.000 km', cost: 'R$ 0,00', details: 'Limpeza com querosene e lubrificação com Motul C4.' },
  { id: '3', service: 'Troca do Pneu Traseiro', date: '10/04/2026', km: '11.200 km', cost: 'R$ 350,00', details: 'Pneu Michelin Pilot Street 2 instalado.' },
  { id: '4', service: 'Revisão Geral - 10k', date: '15/02/2026', km: '10.000 km', cost: 'R$ 250,00', details: 'Verificação de freios, suspensão, injeção e reaperto de parafusos.' },
  { id: '5', service: 'Troca das Pastilhas de Freio', date: '10/01/2026', km: '9.500 km', cost: 'R$ 120,00', details: 'Pastilhas de cerâmica na dianteira e traseira.' },
  { id: '6', service: 'Troca de Fluido de Freio', date: '10/01/2026', km: '9.500 km', cost: 'R$ 40,00', details: 'Fluido DOT 4.' },
  { id: '7', service: 'Troca do Filtro de Ar', date: '20/11/2025', km: '8.000 km', cost: 'R$ 60,00', details: 'Filtro esportivo lavável instalado.' },
  { id: '8', service: 'Troca da Relação', date: '05/10/2025', km: '6.500 km', cost: 'R$ 400,00', details: 'Kit relação DID com retentor.' },
  { id: '9', service: 'Troca da Vela de Ignição', date: '15/08/2025', km: '5.000 km', cost: 'R$ 70,00', details: 'Vela de Iridium NGK.' },
  { id: '10', service: 'Alinhamento e Balanceamento', date: '01/06/2025', km: '3.000 km', cost: 'R$ 90,00', details: 'Balanceamento das duas rodas após pegar buraco forte.' },
  { id: '11', service: 'Revisão Inicial na Concessionária', date: '10/02/2025', km: '1.000 km', cost: 'R$ 0,00', details: 'Revisão obrigatória de garantia. Óleo e filtro trocados.' },
];

export default function ListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.listItem}
      onPress={() => navigation.navigate('Details', { service: item })}
    >
      <View style={styles.listIcon}>
        <Ionicons name="build" size={24} color="#F97316" />
      </View>
      <View style={styles.listContent}>
        <Text style={styles.listTitle}>{item.service}</Text>
        <Text style={styles.listSubtitle}>{item.date} • {item.km}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={maintenanceData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  listItem: {
    flexDirection: 'row', backgroundColor: '#1E1E1E', padding: 16,
    borderRadius: 12, marginBottom: 12, alignItems: 'center',
  },
  listIcon: { backgroundColor: '#333', padding: 10, borderRadius: 8, marginRight: 16 },
  listContent: { flex: 1 },
  listTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  listSubtitle: { color: '#888', marginTop: 4 },
});