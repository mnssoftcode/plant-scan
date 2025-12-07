/**
 * Function for plant disease inference using TFLite model
 * This function uses the actual TFLite model for inference
 */

import TensorFlowLiteModule from './tensorflowLite';

export async function runPlantDiseaseInference(
  imagePath: string
): Promise<{ label: string; confidence: number }> {
  try {
    // Run inference on the image using TensorFlow Lite
    const result = await TensorFlowLiteModule.runInference(imagePath);
    
    // Return the result
    return {
      label: result.label,
      confidence: result.confidence,
    };
  } catch (error) {
    console.error('Inference failed:', error);
    // Fallback to unknown result in case of error
    return { label: 'Unknown', confidence: 0 };
  }
}
