import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { getHistory, clearHistory, ScanHistoryItem } from '../services/historyService';

type Props = {
  navigation: any;
};

function HistoryScreen({ navigation }: Props) {
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const historyData = await getHistory();
      setHistory(historyData);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all scan history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearHistory();
            setHistory([]);
          },
        },
      ]
    );
  };

  const renderHistoryItem = ({ item }: { item: ScanHistoryItem }) => {
    const formattedDate = item.timestamp.toLocaleDateString();
    const formattedTime = item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const confidencePercentage = (item.confidence * 100).toFixed(1);
    
    return (
      <TouchableOpacity 
        style={styles.historyItem}
        onPress={() =>
          navigation.navigate('Result', {
            imagePath: item.imagePath,
            cachedLabel: item.diseaseName,
            cachedConfidence: item.confidence,
          })
        }
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.imagePath }} style={styles.historyImage} resizeMode="cover" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.diseaseName}>{item.diseaseName.replace(/___/g, ' - ').replace(/_/g, ' ')}</Text>
          <Text style={styles.confidenceText}>Confidence: {confidencePercentage}%</Text>
          <Text style={styles.dateText}>{formattedDate} at {formattedTime}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={require('../assets/back.png')} style={styles.backButton} />
        </TouchableOpacity>
        <Text style={styles.title}>Scan History</Text>
        {history.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearHistory}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading history...</Text>
        </View>
      ) : history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No scan history yet</Text>
          <Text style={styles.emptySubtext}>Scan a plant leaf to see results here</Text>
          <TouchableOpacity 
            style={styles.scanButton}
            onPress={() => navigation.navigate('Camera')}
          >
            <Text style={styles.scanButtonText}>Scan Now</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderHistoryItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  clearButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#ffebee',
    position: 'absolute',
    right: 15,
  },
  clearButtonText: {
    color: '#e53935',
    fontWeight: '600',
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#6c757d',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#6c757d',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 16,
    color: '#9ca3af',
    marginBottom: 30,
    textAlign: 'center',
  },
  scanButton: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  scanButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  listContainer: {
    padding: 20,
  },
  historyItem: {
    height: 100,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    elevation: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    width: 100,
    height: 100,
  },
  historyImage: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  diseaseName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d5016',
    marginBottom: 5,
  },
  confidenceText: {
    fontSize: 16,
    color: '#4caf50',
    fontWeight: '600',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  backButton: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
});

export default HistoryScreen;