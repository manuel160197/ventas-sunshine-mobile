import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import customTheme from './src/styles/theme';

export default function App() {
  useEffect(() => {
    // Configuración inicial
  }, []);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={customTheme}>
        <NavigationContainer>
          <BottomTabNavigator />
        </NavigationContainer>
        <StatusBar barStyle="dark-content" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
