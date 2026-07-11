/**
 * Function for plant disease inference using TFLite model
 */

import TensorFlowLiteModule from './tensorflowLite';

export async function runPlantDiseaseInference(
  imagePath: string,
): Promise<{ label: string; confidence: number }> {
  if (!TensorFlowLiteModule) {
    throw new Error(
      'TensorFlow Lite module is not available on this platform. Please run the app on Android.',
    );
  }

  try {
    // Run inference on the image using TensorFlow Lite
    const result = await TensorFlowLiteModule.runInference(imagePath);

    return {
      label: result.label,
      confidence: result.confidence,
    };
  } catch (error) {
    console.error('Inference failed:', error);
    throw error; // Re-throw so ResultScreen can show a proper error message
  }
}
