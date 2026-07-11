import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import CameraScreen from '../screens/CameraScreen';
import ResultScreen from '../screens/ResultScreen';
import HistoryScreen from '../screens/HistoryScreen';

export type RootStackParamList = {
  Home: undefined;
  Camera: undefined;
  Result: { imagePath: string; cachedLabel?: string; cachedConfidence?: number };
  History: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Plant Health Detector',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="Camera" 
          component={CameraScreen} 
          options={{ 
            title: 'Scan Leaf',
            headerTintColor: 'white',
            headerStyle: {
              backgroundColor: 'black',
            },
          }} 
        />
        <Stack.Screen 
          name="Result" 
          component={ResultScreen} 
          options={{ 
            title: 'Analysis Results',
          }} 
        />
        <Stack.Screen 
          name="History" 
          component={HistoryScreen} 
          options={{ 
            title: 'Scan History',
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigator;
export type HomeScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'Home'>['navigation'];
export type CameraScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'Camera'>['navigation'];
export type ResultScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'Result'>['navigation'];
export type HistoryScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'History'>['navigation'];
export type ResultScreenRouteProp = NativeStackScreenProps<RootStackParamList, 'Result'>['route'];