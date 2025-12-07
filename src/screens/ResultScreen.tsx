import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { DISEASE_INFO } from '../constants/diseaseInfo';
import { runPlantDiseaseInference } from '../ml/inference';
import { saveToHistory } from '../services/historyService';

type Props = {
  route: any;
  navigation: any;
};

function ResultScreen({ route, navigation }: Props) {
  const { imagePath } = route.params;
  const [result, setResult] = useState<{ label: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analyzeImage = async () => {
      try {
        const inferenceResult = await runPlantDiseaseInference(imagePath);
        setResult(inferenceResult);
        
        // Save to history
        await saveToHistory({
          imagePath,
          diseaseName: inferenceResult.label,
          confidence: inferenceResult.confidence,
        });
      } catch (error) {
        console.error('Inference failed:', error);
        setResult({ label: 'Unknown', confidence: 0 });
      } finally {
        setLoading(false);
      }
    };

    analyzeImage();
  }, [imagePath]);

  const diseaseInfo = result ? DISEASE_INFO[result.label] : DISEASE_INFO["Unknown"];
  const confidencePercentage = result ? (result.confidence * 100).toFixed(1) : '0';

  return (
    <SafeAreaView style={styles.container}>
         <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                  <Image source={require('../assets/back.png')} style={styles.backButton} />
                </TouchableOpacity>
                <Text style={styles.title}>Analysis Result</Text>
              </View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* <Text style={styles.title}>Analysis Result</Text> */}
        
        {/* Captured Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: imagePath }} style={styles.capturedImage} resizeMode="cover" />
        </View>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4caf50" />
            <Text style={styles.loadingText}>Analyzing leaf health...</Text>
          </View>
        ) : result ? (
          <View style={styles.resultContainer}>
            <View style={styles.resultCard}>
              <Text style={styles.diseaseName}>{result.label.replace(/___/g, ' - ').replace(/_/g, ' ')}</Text>
              <View style={styles.confidenceContainer}>
                <Text style={styles.confidenceLabel}>Confidence</Text>
                <Text style={styles.confidenceValue}>{confidencePercentage}%</Text>
              </View>
              
              {diseaseInfo && (
                <>
                  <View style={styles.infoSection}>
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{diseaseInfo.description}</Text>
                  </View>
                  
                  <View style={styles.infoSection}>
                    <Text style={styles.sectionTitle}>Treatment</Text>
                    <Text style={styles.treatment}>{diseaseInfo.treatment}</Text>
                  </View>
                </>
              )}
            </View>
          </View>
        ) : (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Failed to analyze the image. Please try again.</Text>
          </View>
        )}
        
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.secondaryButton, styles.historyButton]}
            onPress={() => navigation.navigate('History')}
          >
            <Text style={styles.secondaryButtonText}>View History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.scanAgainButton}
            onPress={() => navigation.navigate('Camera')}
          >
            <Text style={styles.scanAgainButtonText}>Scan Another Leaf</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    paddingBottom: 30,
  },
 header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2d5016',
    marginLeft: 10,
  },
    backButton: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  capturedImage: {
    width: '100%',
    height: 300,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 18,
    color: '#6c757d',
    fontWeight: '500',
  },
  resultContainer: {
    paddingHorizontal: 20,
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 20,
  },
  diseaseName: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2d5016',
  },
  confidenceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 15,
    marginBottom: 25,
  },
  confidenceLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d5016',
  },
  confidenceValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4caf50',
  },
  infoSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#2d5016',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  treatment: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  errorContainer: {
    padding: 20,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#e53935',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  scanAgainButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    flex: 1,
    marginLeft: 10,
  },
  scanAgainButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'white',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  secondaryButtonText: {
    color: '#4caf50',
    fontSize: 18,
    fontWeight: '700',
  },
  historyButton: {
    backgroundColor: 'white',
  },
});

export default ResultScreen;