/**
 * Plant Health Detector App
 * React Native App for detecting plant diseases using ML
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;