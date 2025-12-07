import AsyncStorage from '@react-native-async-storage/async-storage';

export type ScanHistoryItem = {
  id: string;
  imagePath: string;
  diseaseName: string;
  confidence: number;
  timestamp: Date;
};

const HISTORY_KEY = 'plant_scan_history';

export const saveToHistory = async (item: Omit<ScanHistoryItem, 'id' | 'timestamp'>): Promise<void> => {
  try {
    const existingHistory = await getHistory();
    const newItem: ScanHistoryItem = {
      id: Date.now().toString(),
      ...item,
      timestamp: new Date(),
    };
    
    const updatedHistory = [newItem, ...existingHistory].slice(0, 50); // Keep only last 50 items
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save to history:', error);
  }
};

export const getHistory = async (): Promise<ScanHistoryItem[]> => {
  try {
    const history = await AsyncStorage.getItem(HISTORY_KEY);
    if (history) {
      const parsedHistory = JSON.parse(history);
      // Convert timestamp strings back to Date objects
      return parsedHistory.map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp),
      }));
    }
    return [];
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
};

export const clearHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
};