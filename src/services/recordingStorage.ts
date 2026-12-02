import AsyncStorage from "@react-native-async-storage/async-storage";
import { Recording } from "../types/recording";

const STORAGE_KEY = "voice_journal_recordings";

export async function getRecordings(): Promise<Recording[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data) as Recording[];
}

export async function saveRecording(recording: Recording): Promise<void> {
  const recordings = await getRecordings();

  recordings.unshift(recording);

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(recordings));
}
