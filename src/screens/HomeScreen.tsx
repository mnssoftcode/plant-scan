import * as React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

type Props = {
  navigation: any;
};

function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Plant Health Detector</Text>
        <Text style={styles.subtitle}>Capture a leaf photo to detect disease</Text>
        
        <View style={styles.illustrationContainer}>
          <View style={styles.circle}>
            <View style={styles.innerCircle} />
          </View>
        </View>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.buttonText}>Scan Plant Leaf</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={() => navigation.navigate('History')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>View History</Text>
        </TouchableOpacity>
        
        {/* Information note about plant types and accuracy */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteTitle}>Note:</Text>
          <Text style={styles.noteText}>
            This app is optimized for Tomato, Pepper (Bell), and Potato plants.  
            You can scan any leaf, but accuracy is highest for these plants and their trained diseases.
          </Text>
          <Text style={styles.noteText}>
            The confidence score shows how sure the model is about its prediction.  
            Lower scores may mean the leaf is from a different plant or an untrained disease.
          </Text>
        </View>
        
        <Text style={styles.footerText}>
          Powered by AI • Instant Results
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: '#2d5016',
    marginBottom: 15,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#6c757d',
    marginBottom: 40,
    lineHeight: 26,
  },
  illustrationContainer: {
    marginVertical: 40,
  },
  circle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#c8e6c9',
  },
  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4caf50',
    opacity: 0.8,
  },
  button: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 35,
    paddingVertical: 18,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginBottom: 20,
    width: '100%',
    maxWidth: 300,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#4caf50',
    marginBottom: 30,
  },
  secondaryButtonText: {
    color: '#4caf50',
  },
  footerText: {
    color: '#6c757d',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },
  // Note styles
  noteContainer: {
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#c8e6c9',
    marginBottom: 20,
    width: '100%',
    maxWidth: 300,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d5016',
    marginBottom: 5,
  },
  noteText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default HomeScreen;