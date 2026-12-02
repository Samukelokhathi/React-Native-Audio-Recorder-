import AsyncStorage from "@react-native-async-storage/async-storage";
import { File } from "expo-file-system";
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
  const audioFile = new File(recording.uri);

  if (!audioFile.exists) {
    throw new Error("The audio file was not found on the device.");
  }

  if (recording.durationMillis <= 0) {
    throw new Error("The recording is empty.");
  }

  const recordings = await getRecordings();

  recordings.unshift(recording);

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(recordings));
}
