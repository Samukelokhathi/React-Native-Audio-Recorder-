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

export async function renameRecording(
  recordingId: string,
  newName: string,
): Promise<Recording[]> {
  const recordings = await getRecordings();

  const updatedRecordings = recordings.map((recording) =>
    recording.id === recordingId
      ? { ...recording, name: newName.trim() }
      : recording,
  );

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecordings));

  return updatedRecordings;
}

export async function deleteRecording(
  recordingId: string,
): Promise<Recording[]> {
  const recordings = await getRecordings();

  const recordingToDelete = recordings.find(
    (recording) => recording.id === recordingId,
  );

  if (!recordingToDelete) {
    throw new Error("Recording could not be found.");
  }

  const audioFile = new File(recordingToDelete.uri);

  if (audioFile.exists) {
    audioFile.delete();
  }

  const updatedRecordings = recordings.filter(
    (recording) => recording.id !== recordingId,
  );

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecordings));

  return updatedRecordings;
}
