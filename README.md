# Plant Health Detector

A React Native app for detecting plant diseases using machine learning.

## Features

- Capture plant leaf photos using the device camera
- Analyze images to detect plant diseases
- Display disease information and treatment suggestions

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. iOS Specific Setup

For iOS, you need to install pods:

```bash
cd ios && pod install && cd ..
```

Also, add the following permissions to your `Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>We need camera access to capture plant photos for disease detection</string>
```

### 3. Android Specific Setup

Add the following permissions to your `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.CAMERA" />
```

### 4. Vision Camera Permissions

The app uses `react-native-vision-camera` which requires additional setup:

#### iOS
Add to `ios/YourApp/Info.plist`:
```xml
<key>NSCameraUsageDescription</key>
<string>We need camera access to capture plant photos for disease detection</string>
```

#### Android
Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-feature android:name="android.hardware.camera" />
```

### 5. Run the App

```bash
# For iOS
npm run ios

# For Android
npm run android
```

## Project Structure

```
src/
├── navigation/        # React Navigation setup
├── screens/           # App screens (Home, Camera, Result)
├── ml/                # Machine learning inference module
├── constants/         # Disease information mappings
assets/
├── model/             # ML model files (plant_disease_model.tflite, labels.txt)
```

## How It Works

1. User opens the app and navigates to the camera screen
2. User captures a photo of a plant leaf
3. The image is sent to the ML inference module
4. The app displays the analysis result with disease information and treatment suggestions

## ML Integration

The app includes a stubbed ML inference module that can be easily replaced with actual TFLite integration:

```typescript
// src/ml/inference.ts
export async function runPlantDiseaseInference(imagePath: string): Promise<{
  label: string;
  confidence: number;
}> {
  // TODO: integrate with actual TFLite inference native module here
}
```

## Adding Real ML Model Support

To integrate a real TensorFlow Lite model:

1. Replace the stub implementation in `src/ml/inference.ts`
2. Ensure the model file is properly bundled with the app
3. Implement the native module integration for iOS and Android

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request