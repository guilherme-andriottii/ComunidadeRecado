import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#87CEEB',
        },

        headerTintColor: '#0F52BA',

        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },

        tabBarActiveTintColor: '#0F52BA',

        tabBarInactiveTintColor: '#6B8FB3',

        tabBarStyle: {
          backgroundColor: '#F7FBFF',
          borderTopWidth: 0,
          height: 72,
          paddingBottom: 8,
          paddingTop: 8,

          shadowColor: '#000',

          shadowOffset: {
            width: 0,
            height: -2,
          },

          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 8,
        },

        sceneStyle: {
          backgroundColor: '#F7FBFF',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="espiritualidade"
        options={{
          title: 'Espiritualidade',
          tabBarIcon: ({ color }) => (
            <Ionicons name="sparkles" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="missao"
        options={{
          title: 'Missão',
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="oracoes"
        options={{
          title: 'Orações',
          tabBarIcon: ({ color }) => (
            <Ionicons name="book" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="galeria"
        options={{
          title: 'Galeria',
          tabBarIcon: ({ color }) => (
            <Ionicons name="images" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}