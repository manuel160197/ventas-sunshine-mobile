import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import InventoryScreen from '../screens/InventoryScreen';
import SalesScreen from '../screens/SalesScreen';
import CameraScreen from '../screens/CameraScreen';
import { COLORS } from '../styles/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const InventoryStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyleInterpolator: ({ current }) => ({
          headerStyle: {
            opacity: current.progress,
          },
        }),
        headerShown: true,
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="InventoryList"
        component={InventoryScreen}
        options={{
          title: 'Inventario',
          headerStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      />
    </Stack.Navigator>
  );
};

const SalesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="SalesList"
        component={SalesScreen}
        options={{
          title: 'Vender',
          headerStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      />
    </Stack.Navigator>
  );
};

const CameraStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{
          title: 'Nueva Foto',
          headerStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      />
    </Stack.Navigator>
  );
};

function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.lightText,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Inventory') {
            iconName = 'package-multiple';
          } else if (route.name === 'Sales') {
            iconName = 'shopping-cart';
          } else if (route.name === 'Camera') {
            iconName = 'camera-plus';
          }

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Inventory"
        component={InventoryStack}
        options={{
          title: 'Inventario',
        }}
      />
      <Tab.Screen
        name="Sales"
        component={SalesStack}
        options={{
          title: 'Vender',
        }}
      />
      <Tab.Screen
        name="Camera"
        component={CameraStack}
        options={{
          title: 'Nueva Foto',
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
