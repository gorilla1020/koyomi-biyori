import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  CalendarScreen,
  SekkiScreen,
  WarekiScreen,
  KyuseiScreen,
  KichibiScreen,
} from './src/screens';

const Tab = createBottomTabNavigator();

// シンプルなアイコンコンポーネント
const TabIcon = ({ label, focused }: { label: string; focused: boolean }) => (
  <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.5 }}>{label}</Text>
);

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.header}>
        <Text style={styles.appTitle}>暦マスター</Text>
      </View>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#1976D2',
          tabBarInactiveTintColor: '#999999',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#E0E0E0',
            paddingTop: 4,
            paddingBottom: 4,
            height: 56,
          },
          tabBarLabelStyle: {
            fontSize: 9,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen
          name="Calendar"
          component={CalendarScreen}
          options={{
            tabBarLabel: '六曜',
            tabBarIcon: ({ focused }) => <TabIcon label="📅" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Sekki"
          component={SekkiScreen}
          options={{
            tabBarLabel: '節気',
            tabBarIcon: ({ focused }) => <TabIcon label="🌸" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Wareki"
          component={WarekiScreen}
          options={{
            tabBarLabel: '和暦',
            tabBarIcon: ({ focused }) => <TabIcon label="🎌" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Kyusei"
          component={KyuseiScreen}
          options={{
            tabBarLabel: '九星',
            tabBarIcon: ({ focused }) => <TabIcon label="⭐" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Kichibi"
          component={KichibiScreen}
          options={{
            tabBarLabel: '吉日',
            tabBarIcon: ({ focused }) => <TabIcon label="🎯" focused={focused} />,
          }}
        />
      </Tab.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1976D2',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
