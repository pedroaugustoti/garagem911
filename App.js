import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importando as telas separadas (Requisito 6)
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import MapScreen from './screens/MapScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigator para a aba de Histórico (Lista -> Detalhes)
function HistoryStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1E1E1E' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="HistoryList" component={ListScreen} options={{ title: 'Histórico de Manutenção' }} />
      <Stack.Screen name="Details" component={DetailScreen} options={{ title: 'Detalhes do Serviço' }} />
    </Stack.Navigator>
  );
}

// Bottom Tab Navigator (Navegação principal)
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'History') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Map') {
              iconName = focused ? 'map' : 'map-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#F97316',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: { backgroundColor: '#1E1E1E', borderTopColor: '#333' },
          headerStyle: { backgroundColor: '#1E1E1E' },
          headerTintColor: '#fff',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Garagem 911' }} />
        <Tab.Screen name="History" component={HistoryStackNavigator} options={{ headerShown: false, title: 'Histórico' }} />
        <Tab.Screen name="Map" component={MapScreen} options={{ title: 'Oficinas (GPS)' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}