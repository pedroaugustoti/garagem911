import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mechanics, setMechanics] = useState([]);

  useEffect(() => {
    (async () => {
      // 1. Pede permissão e pega a localização
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permissão de GPS negada.');
        setLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      // 2. Simula oficinas mecânicas próximas baseadas na sua localização real
      setMechanics([
        {
          id: 1,
          title: "Garage 911 (Especializada)",
          description: "Revisão, customização e pintura",
          latitude: loc.coords.latitude + 0.004,
          longitude: loc.coords.longitude + 0.004,
        },
        {
          id: 2,
          title: "Moto Peças Rápida",
          description: "Troca de óleo, relação e pneus",
          latitude: loc.coords.latitude - 0.003,
          longitude: loc.coords.longitude - 0.005,
        }
      ]);

      setLoading(false);
    })();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho da Tela */}
      <View style={styles.header}>
        <Ionicons name="map" size={32} color="#F97316" />
        <View style={styles.headerText}>
          <Text style={styles.title}>Oficinas Próximas</Text>
          <Text style={styles.subtitle}>Encontre especialistas na sua região</Text>
        </View>
      </View>
      
      {/* Área do Mapa */}
      <View style={styles.mapContainer}>
        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#F97316" />
            <Text style={styles.loadingText}>Obtendo localização via satélite...</Text>
          </View>
        ) : errorMsg ? (
          <View style={styles.centerBox}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        ) : (
          <MapView 
            style={styles.map}
            initialRegion={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              latitudeDelta: 0.03, // Controla o zoom inicial
              longitudeDelta: 0.03,
            }}
            showsUserLocation={true} // Mostra a bolinha azul com a sua localização
            showsMyLocationButton={true} // Botão para centralizar em você
          >
            {/* Renderiza os pinos das oficinas no mapa */}
            {mechanics.map((mech) => (
              <Marker
                key={mech.id}
                coordinate={{ latitude: mech.latitude, longitude: mech.longitude }}
                title={mech.title}
                description={mech.description}
                pinColor="#F97316" // Cor temática do app
              />
            ))}
          </MapView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#1E1E1E',
    borderBottomWidth: 1,
    borderBottomColor: '#333'
  },
  headerText: { marginLeft: 15 },
  title: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
  subtitle: { color: '#888', fontSize: 14, marginTop: 2 },
  mapContainer: { flex: 1, overflow: 'hidden' },
  map: { 
    width: Dimensions.get('window').width, 
    height: Dimensions.get('window').height 
  },
  centerBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#1E1E1E' },
  loadingText: { color: '#888', marginTop: 15, fontSize: 16 },
  errorText: { color: '#F87171', fontWeight: 'bold', fontSize: 16, textAlign: 'center' },
});