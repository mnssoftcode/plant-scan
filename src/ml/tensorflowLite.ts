/**
 * TypeScript definition for TensorFlowLiteModule native module
 */

import { NativeModules, Platform } from 'react-native';

interface TensorFlowLiteInterface {
  runInference(imagePath: string): Promise<{ label: string; confidence: number }>;
}

const { TensorFlowLiteModule } = NativeModules;

if (!TensorFlowLiteModule) {
  if (Platform.OS === 'ios') {
    console.warn(
      '[TensorFlowLite] iOS is not supported. The TFLite native module is Android-only.',
    );
  } else {
    console.error(
      '[TensorFlowLite] Native module not found. Ensure the app was built with the native module linked (run `npx react-native run-android`).',
    );
  }
}

export default TensorFlowLiteModule as TensorFlowLiteInterface | null;