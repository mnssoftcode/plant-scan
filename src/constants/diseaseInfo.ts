export type Severity = 'low' | 'medium' | 'high' | 'none';

export type DiseaseData = {
  description: string;
  treatment: string;
  severity: Severity;
  plantType: string;
  tips: string[];
};

export const DISEASE_INFO: Record<string, DiseaseData> = {
  "Pepper__bell___Bacterial_spot": {
    description: "Bacterial disease causing water-soaked spots on pepper leaves and fruits that become raised and scabby.",
    treatment: "Use copper-based treatments. Avoid working in wet plants. Rotate crops and use disease-free seeds.",
    severity: 'medium',
    plantType: 'Bell Pepper',
    tips: [
      'Remove infected leaves immediately',
      'Avoid overhead watering',
      'Apply copper sprays at first sign',
    ],
  },
  "Pepper__bell___healthy": {
    description: "Your bell pepper plant appears healthy with no visible signs of disease.",
    treatment: "Maintain consistent watering and fertilization. Watch for common pepper pests.",
    severity: 'none',
    plantType: 'Bell Pepper',
    tips: [
      'Keep a regular watering schedule',
      'Feed with balanced fertilizer monthly',
      'Inspect weekly for early pest signs',
    ],
  },
  "Potato___Early_blight": {
    description: "Fungal disease causing dark concentric spots on potato leaves, leading to premature defoliation.",
    treatment: "Rotate with non-host crops. Apply fungicides preventatively. Remove volunteer potato plants.",
    severity: 'medium',
    plantType: 'Potato',
    tips: [
      'Mulch around base to reduce soil splash',
      'Remove lower infected leaves first',
      'Apply fungicide before wet weather',
    ],
  },
  "Potato___Late_blight": {
    description: "Destructive fungal disease causing rapid blackening and decay of foliage and tubers, infamous for causing the Irish Potato Famine.",
    treatment: "Apply protective fungicides regularly during wet periods. Harvest tubers before frost. Destroy cull potatoes.",
    severity: 'high',
    plantType: 'Potato',
    tips: [
      'Act quickly — spread is very fast',
      'Destroy all infected material',
      'Harvest healthy tubers immediately',
    ],
  },
  "Potato___healthy": {
    description: "Your potato plant appears healthy with no visible signs of disease.",
    treatment: "Continue regular watering and fertilization. Monitor for pests and diseases weekly.",
    severity: 'none',
    plantType: 'Potato',
    tips: [
      'Hill soil around stems as they grow',
      'Water deeply but infrequently',
      'Rotate planting beds each season',
    ],
  },
  "Tomato_Bacterial_spot": {
    description: "Bacterial infection causing small, water-soaked spots on leaves, stems, and fruits that become raised and scabby.",
    treatment: "Use copper-based bactericides. Avoid working in wet plants. Rotate crops and use disease-free seeds.",
    severity: 'medium',
    plantType: 'Tomato',
    tips: [
      'Splash water only on roots, not leaves',
      'Sterilize pruning tools between cuts',
      'Apply copper spray in early morning',
    ],
  },
  "Tomato_Early_blight": {
    description: "A common fungal disease causing concentric rings on lower leaves, which eventually yellow and drop.",
    treatment: "Rotate crops annually. Apply mulch to prevent soil splash. Use fungicides containing chlorothalonil or mancozeb.",
    severity: 'low',
    plantType: 'Tomato',
    tips: [
      'Remove yellowing lower leaves promptly',
      'Add 3-4 inches of organic mulch',
      'Water at the base, not overhead',
    ],
  },
  "Tomato_Late_blight": {
    description: "A serious fungal disease affecting tomato plants, causing dark, water-soaked lesions on leaves and stems.",
    treatment: "Apply copper-based fungicides early in the season. Remove and destroy infected plant material. Ensure good air circulation and avoid overhead watering.",
    severity: 'high',
    plantType: 'Tomato',
    tips: [
      'Remove and bag all infected parts immediately',
      'Increase spacing between plants',
      'Apply preventive fungicide in humid weather',
    ],
  },
  "Tomato_Leaf_Mold": {
    description: "Fungal disease causing pale green to yellow spots on upper leaf surfaces and olive-green mold underneath.",
    treatment: "Improve ventilation in greenhouse settings. Apply fungicides containing chlorothalonil. Water at soil level.",
    severity: 'low',
    plantType: 'Tomato',
    tips: [
      'Improve air circulation around plants',
      'Reduce humidity in enclosed spaces',
      'Water early in the day so leaves dry',
    ],
  },
  "Tomato_Septoria_leaf_spot": {
    description: "Fungal infection causing small, circular spots with gray centers and dark borders on leaves.",
    treatment: "Remove affected leaves immediately. Apply fungicides preventatively. Space plants properly for air circulation.",
    severity: 'medium',
    plantType: 'Tomato',
    tips: [
      'Pick off affected leaves by hand',
      'Avoid working with wet foliage',
      'Apply mulch to prevent rain splash',
    ],
  },
  "Tomato_Spider_mites_Two_spotted_spider_mite": {
    description: "Tiny pests that pierce plant cells, causing stippling, yellowing, and fine webbing on leaves.",
    treatment: "Increase humidity around plants. Use insecticidal soap or neem oil spray. Encourage beneficial predators like ladybugs.",
    severity: 'medium',
    plantType: 'Tomato',
    tips: [
      'Spray undersides of leaves with water daily',
      'Release ladybugs as natural predators',
      'Apply neem oil in evening to avoid leaf burn',
    ],
  },
  "Tomato__Target_Spot": {
    description: "Fungal disease creating target-like rings on leaves and sometimes on fruits, leading to defoliation.",
    treatment: "Apply broad-spectrum fungicides. Practice crop rotation. Remove infected plant debris promptly.",
    severity: 'medium',
    plantType: 'Tomato',
    tips: [
      'Clear fallen leaves from around plants',
      'Avoid wetting foliage when watering',
      'Rotate tomato beds every 2-3 years',
    ],
  },
  "Tomato__Tomato_YellowLeaf__Curl_Virus": {
    description: "Viral disease causing yellowing, curling, and stunting of leaves, severely reducing yield.",
    treatment: "Control whitefly populations with reflective mulches and insecticides. Remove infected plants immediately.",
    severity: 'high',
    plantType: 'Tomato',
    tips: [
      'Remove infected plants to stop spread',
      'Use reflective mulches to repel whiteflies',
      'Plant resistant varieties next season',
    ],
  },
  "Tomato__Tomato_mosaic_virus": {
    description: "Viral infection causing mottled light and dark green patches on leaves, stunted growth.",
    treatment: "Remove and destroy infected plants. Disinfect tools with bleach solution. Control aphid vectors.",
    severity: 'high',
    plantType: 'Tomato',
    tips: [
      'Never use tobacco products near plants',
      'Wash hands before handling seedlings',
      'Disinfect tools with 10% bleach solution',
    ],
  },
  "Tomato_healthy": {
    description: "Your tomato plant appears healthy with no visible signs of disease.",
    treatment: "Maintain regular watering and fertilization. Monitor for pests or early disease symptoms.",
    severity: 'none',
    plantType: 'Tomato',
    tips: [
      'Prune suckers for better airflow',
      'Feed with calcium to prevent blossom end rot',
      'Rotate beds each growing season',
    ],
  },
  "Unknown": {
    description: "Unable to identify the plant or disease. The image may be unclear or not of a plant leaf.",
    treatment: "Try capturing the image with better lighting and focus. Ensure the subject is a clear, close-up of a plant leaf.",
    severity: 'low',
    plantType: 'Unknown',
    tips: [
      'Use natural daylight for best results',
      'Hold camera 6-12 inches from the leaf',
      'Focus on a single leaf clearly',
    ],
  },
};
