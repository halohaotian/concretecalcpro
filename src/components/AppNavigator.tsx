import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SCREENS } from '../constants';

import HomeScreen from '../screens/HomeScreen';
import SlabScreen from '../screens/SlabScreen';
import FootingScreen from '../screens/FootingScreen';
import ColumnScreen from '../screens/ColumnScreen';
import StairsScreen from '../screens/StairsScreen';
import BagsScreen from '../screens/BagsScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  [SCREENS.HOME]: undefined;
  [SCREENS.SLAB]: undefined;
  [SCREENS.FOOTING]: undefined;
  [SCREENS.COLUMN]: undefined;
  [SCREENS.STAIRS]: undefined;
  [SCREENS.BAGS]: undefined;
  [SCREENS.SETTINGS]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking = {
  prefixes: ['com.tenx.concretecalcpro://'],
  config: {
    screens: {
      [SCREENS.HOME]: 'home',
      [SCREENS.SLAB]: 'slab',
      [SCREENS.FOOTING]: 'footing',
      [SCREENS.COLUMN]: 'column',
      [SCREENS.STAIRS]: 'stairs',
      [SCREENS.BAGS]: 'bags',
      [SCREENS.SETTINGS]: 'settings',
    },
  },
};

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator
        initialRouteName={SCREENS.HOME}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name={SCREENS.HOME} component={HomeScreen} />
        <Stack.Screen name={SCREENS.SLAB} component={SlabScreen} />
        <Stack.Screen name={SCREENS.FOOTING} component={FootingScreen} />
        <Stack.Screen name={SCREENS.COLUMN} component={ColumnScreen} />
        <Stack.Screen name={SCREENS.STAIRS} component={StairsScreen} />
        <Stack.Screen name={SCREENS.BAGS} component={BagsScreen} />
        <Stack.Screen name={SCREENS.SETTINGS} component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
