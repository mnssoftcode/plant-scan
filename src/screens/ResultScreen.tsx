import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
  Animated,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import { DISEASE_INFO, Severity } from '../constants/diseaseInfo';
import { runPlantDiseaseInference } from '../ml/inference';
import { saveToHistory } from '../services/historyService';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

type Props = {
  route: any;
  navigation: any;
};

const SEVERITY_CONFIG: Record<Severity, { color: string; bg: string; label: string; icon: string }> = {
  none:  { color: '#2e7d32', bg: '#e8f5e9', label: 'Healthy',   icon: '✓' },
  low:   { color: '#f57f17', bg: '#fff8e1', label: 'Low Risk',   icon: '●' },
  medium:{ color: '#e65100', bg: '#fff3e0', label: 'Moderate',   icon: '▲' },
  high:  { color: '#c62828', bg: '#ffebee', label: 'High Risk',  icon: '⚠' },
};

function ResultScreen({ route, navigation }: Props) {
  const { imagePath, cachedLabel, cachedConfidence } = route.params;
  const hasCachedResult = cachedLabel !== undefined && cachedConfidence !== undefined;

  const [result, setResult] = useState<{ label: string; confidence: number } | null>(
    hasCachedResult ? { label: cachedLabel, confidence: cachedConfidence } : null,
  );
  const [loading, setLoading] = useState(!hasCachedResult);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const barAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (hasCachedResult) {
      animateIn();
      return;
    }

    const analyzeImage = async () => {
      try {
        setErrorMessage(null);
        const inferenceResult = await runPlantDiseaseInference(imagePath);
        setResult(inferenceResult);

        await saveToHistory({
          imagePath,
          diseaseName: inferenceResult.label,
          confidence: inferenceResult.confidence,
        });

        animateIn();
      } catch (error: any) {
        console.error('Inference failed:', error);
        setErrorMessage(
          error?.message ?? 'Failed to analyze the image. Please try again.',
        );
        setResult(null);
      } finally {
        setLoading(false);
      }
    };

    analyzeImage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePath, hasCachedResult]);

  const animateIn = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.timing(barAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }).start();
    });
  }, [fadeAnim, slideAnim, barAnim]);

  const diseaseInfo = result
    ? DISEASE_INFO[result.label] ?? DISEASE_INFO.Unknown
    : null;
  const confidencePercentage = result ? (result.confidence * 100).toFixed(1) : '0';
  const severity = diseaseInfo?.severity ?? 'low';
  const sevConfig = SEVERITY_CONFIG[severity];

  const handleShare = async () => {
    if (!result || !diseaseInfo) return;
    try {
      await Share.share({
        message: `🌿 PlantScan Result\n\n` +
          `Plant: ${diseaseInfo.plantType}\n` +
          `Diagnosis: ${result.label.replace(/___/g, ' - ').replace(/_/g, ' ')}\n` +
          `Confidence: ${confidencePercentage}%\n` +
          `Severity: ${sevConfig.label}\n\n` +
          `${diseaseInfo.description}\n\n` +
          `Treatment: ${diseaseInfo.treatment}`,
      });
    } catch {}
  };

  const renderProgressBar = () => {
    const width = barAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', `${confidencePercentage}%`],
    });

    const barColor = result!.confidence >= 0.7
      ? '#4caf50'
      : result!.confidence >= 0.4
      ? '#ff9800'
      : '#f44336';

    return (
      <View style={styles.progressOuter}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width,
                backgroundColor: barColor,
              },
            ]}
          />
        </View>
        <Text style={[styles.progressPercent, { color: barColor }]}>
          {confidencePercentage}%
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBack}
          onPress={() => navigation.navigate('Home')}>
          <Image
            source={require('../assets/back.png')}
            style={styles.backButton}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Analysis Result</Text>
        {result && (
          <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
            <Text style={styles.shareBtnText}>Share</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        {/* Image with status overlay */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: imagePath }}
            style={styles.capturedImage}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          {result && (
            <Animated.View
              style={[
                styles.statusBadge,
                { backgroundColor: sevConfig.bg },
                { opacity: fadeAnim },
              ]}>
              <Text style={[styles.statusBadgeIcon, { color: sevConfig.color }]}>
                {sevConfig.icon}
              </Text>
              <Text style={[styles.statusBadgeText, { color: sevConfig.color }]}>
                {sevConfig.label}
              </Text>
            </Animated.View>
          )}
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4caf50" />
            <Text style={styles.loadingText}>Analyzing leaf health...</Text>
            <Text style={styles.loadingSubtext}>This may take a moment</Text>
          </View>
        ) : errorMessage ? (
          <View style={styles.errorCard}>
            <View style={styles.errorIconWrap}>
              <Text style={styles.errorIcon}>✕</Text>
            </View>
            <Text style={styles.errorTitle}>Analysis Failed</Text>
            <Text style={styles.errorText}>{errorMessage}</Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => navigation.navigate('Camera')}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : result ? (
          <Animated.View
            style={[
              styles.resultArea,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}>
            {/* Diagnosis Card */}
            <View style={styles.diagnosisCard}>
              <View style={styles.plantTypeRow}>
                <View style={styles.plantTypePill}>
                  <Text style={styles.plantTypeLabel}>
                    {diseaseInfo?.plantType ?? 'Unknown'}
                  </Text>
                </View>
              </View>

              <Text style={styles.diseaseName}>
                {result.label.replace(/___/g, ' - ').replace(/_/g, ' ')}
              </Text>

              <View style={styles.confidenceRow}>
                <Text style={styles.confidenceLabel}>Confidence</Text>
                {renderProgressBar()}
              </View>
            </View>

            {/* Description Card */}
            <View style={styles.infoCard}>
              <View style={styles.infoCardHeader}>
                <View style={[styles.infoDot, { backgroundColor: '#1565c0' }]} />
                <Text style={styles.infoCardTitle}>Description</Text>
              </View>
              <Text style={styles.infoCardBody}>{diseaseInfo?.description}</Text>
            </View>

            {/* Treatment Card */}
            <View style={styles.infoCard}>
              <View style={styles.infoCardHeader}>
                <View style={[styles.infoDot, { backgroundColor: '#2e7d32' }]} />
                <Text style={styles.infoCardTitle}>Treatment</Text>
              </View>
              <Text style={styles.infoCardBody}>{diseaseInfo?.treatment}</Text>
            </View>

            {/* Tips Card */}
            {diseaseInfo?.tips && diseaseInfo.tips.length > 0 && (
              <View style={styles.tipsCard}>
                <View style={styles.infoCardHeader}>
                  <View style={[styles.infoDot, { backgroundColor: '#e65100' }]} />
                  <Text style={styles.infoCardTitle}>Quick Tips</Text>
                </View>
                {diseaseInfo.tips.map((tip, index) => (
                  <View key={index} style={styles.tipRow}>
                    <Text style={styles.tipBullet}>{index + 1}</Text>
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </View>
            )}
          </Animated.View>
        ) : null}

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('History')}>
            <Text style={styles.secondaryBtnText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Camera')}>
            <Text style={styles.primaryBtnText}>Scan Again</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scrollContainer: {
    paddingBottom: 30,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  headerBack: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginLeft: 10,
    letterSpacing: 0.3,
  },
  shareBtn: {
    backgroundColor: '#e8f5e9',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  shareBtnText: {
    color: '#2e7d32',
    fontWeight: '700',
    fontSize: 14,
  },

  // Image Section
  imageWrapper: {
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  capturedImage: {
    width: '100%',
    height: 280,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  statusBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 2,
  },
  statusBadgeIcon: {
    fontSize: 14,
    fontWeight: '800',
    marginRight: 5,
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Loading
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 50,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    color: '#374151',
    fontWeight: '600',
  },
  loadingSubtext: {
    marginTop: 6,
    fontSize: 14,
    color: '#9ca3af',
  },

  // Error
  errorCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  errorIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffebee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  errorIcon: {
    fontSize: 26,
    color: '#c62828',
    fontWeight: '800',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#c62828',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 28,
    elevation: 2,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // Result Area
  resultArea: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  // Diagnosis Card
  diagnosisCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 22,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    marginBottom: 14,
  },
  plantTypeRow: {
    alignItems: 'center',
    marginBottom: 12,
  },
  plantTypePill: {
    backgroundColor: '#e8f5e9',
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  plantTypeLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2e7d32',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  diseaseName: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1a1a1a',
    lineHeight: 30,
    marginBottom: 20,
  },

  // Confidence Bar
  confidenceRow: {
    marginTop: 4,
  },
  confidenceLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  progressOuter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressPercent: {
    marginLeft: 12,
    fontSize: 18,
    fontWeight: '800',
    minWidth: 55,
    textAlign: 'right',
  },

  // Info Cards
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    marginBottom: 12,
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  infoCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    letterSpacing: 0.3,
  },
  infoCardBody: {
    fontSize: 15,
    lineHeight: 23,
    color: '#4b5563',
  },

  // Tips Card
  tipsCard: {
    backgroundColor: '#fffbeb',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#fde68a',
    marginBottom: 12,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tipBullet: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#e65100',
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 22,
    marginRight: 12,
    overflow: 'hidden',
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#78350f',
  },

  // Bottom Actions
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    elevation: 1,
  },
  secondaryBtnText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '700',
  },
  primaryBtn: {
    flex: 1.3,
    backgroundColor: '#4caf50',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#4caf50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ResultScreen;
