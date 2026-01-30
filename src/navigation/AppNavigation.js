import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, ScanSearch, MessageSquareQuote, BookOpen } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import ScannerScreen from '../screens/ScannerScreen';
import EthicsScreen from '../screens/EthicsScreen';
import JournalScreen from '../screens/JournalScreen';

const Tab = createBottomTabNavigator();

const AppNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTitleStyle: {
          color: COLORS.white,
          fontWeight: 'bold',
        },
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 0,
          elevation: 10,
          height: 65,
          paddingBottom: 10,
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') return <Home color={color} size={size} />;
          if (route.name === 'Scanner') return <ScanSearch color={color} size={size} />;
          if (route.name === 'Ethics') return <MessageSquareQuote color={color} size={size} />;
          if (route.name === 'Journal') return <BookOpen color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Veritas Home' }} />
      <Tab.Screen name="Scanner" component={ScannerScreen} options={{ title: 'Hoax Scanner' }} />
      <Tab.Screen name="Ethics" component={EthicsScreen} options={{ title: 'Ethical Tone' }} />
      <Tab.Screen name="Journal" component={JournalScreen} options={{ title: 'Reflection' }} />
    </Tab.Navigator>
  );
};

export default AppNavigation;