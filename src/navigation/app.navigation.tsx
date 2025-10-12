import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigation from './bottom.navigation';
const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="BottomNav"
        component={BottomNavigation}
      ></Stack.Screen>
    </Stack.Navigator>
  );
};

export default AppNavigation;
