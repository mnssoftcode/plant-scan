/**
 * TypeScript definition for TensorFlowLiteModule native module
 */

import { NativeModules } from 'react-native';

interface TensorFlowLiteInterface {
  runInference(imagePath: string): Promise<{ label: string; confidence: number }>;
}

const { TensorFlowLiteModule } = NativeModules;

export default TensorFlowLiteModule as TensorFlowLiteInterface;