import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [savedFileUri, setSavedFileUri] = useState<string | null>(null);

  const audioRecorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    directory: "document",
  });

  const recorderState = useAudioRecorderState(audioRecorder, 250);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const startRecording = async () => {
    try {
      setIsProcessing(true);
      setSavedFileUri(null);

      const permission = await requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Microphone permission required",
          "Please allow microphone access to record audio.",
        );
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
    } catch (error) {
      Alert.alert(
        "Recording error",
        "Unable to start recording. Please try again.",
      );
      console.error("Start recording error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const stopRecording = async () => {
    try {
      setIsProcessing(true);

      await audioRecorder.stop();

      const fileUri = audioRecorder.uri;

      if (!fileUri) {
        throw new Error("The recording file could not be found.");
      }

      setSavedFileUri(fileUri);

      Alert.alert(
        "Recording saved",
        "Your audio file has been saved on your device.",
      );
    } catch (error) {
      Alert.alert(
        "Saving error",
        "Your recording could not be saved. Please try again.",
      );
      console.error("Stop recording error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRecording = () => {
    if (recorderState.isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>VOICE JOURNAL</Text>
          <Text style={styles.subtitle}>Your personal voice space</Text>
        </View>

        <View style={styles.profile}>
          <Text style={styles.profileText}>V</Text>
        </View>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>Capture your thoughts.</Text>
        <Text style={styles.welcomeDescription}>
          Record your ideas, memories and important moments.
        </Text>
      </View>

      <View style={styles.recordCard}>
        <View style={styles.recordIcon}>
          <Text style={styles.microphone}>🎙</Text>
        </View>

        <Text style={styles.recordTitle}>
          {recorderState.isRecording
            ? "Recording in progress"
            : "Ready to record?"}
        </Text>

        <Text style={styles.recordDescription}>
          {recorderState.isRecording
            ? "Your voice is being captured. Tap below when finished."
            : "Your next great idea starts with a single recording."}
        </Text>

        {recorderState.isRecording && (
          <View style={styles.timerContainer}>
            <View style={styles.recordingDot} />
            <Text style={styles.timer}>
              {formatTime(recorderState.durationMillis)}
            </Text>
          </View>
        )}

        <Pressable
          style={[
            styles.recordButton,
            recorderState.isRecording && styles.stopButton,
            isProcessing && styles.disabledButton,
          ]}
          onPress={handleRecording}
          disabled={isProcessing}
        >
          <Text style={styles.recordButtonText}>
            {isProcessing
              ? "Please wait..."
              : recorderState.isRecording
                ? "Stop Recording"
                : "Start Recording"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Recordings</Text>
        <Text style={styles.recordingCount}>0 recordings</Text>
      </View>

      <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>♫</Text>
        <Text style={styles.emptyTitle}>No recordings yet</Text>
        <Text style={styles.emptyDescription}>
          Your saved voice recordings will appear here.
        </Text>
      </View>

      {savedFileUri && (
        <View style={styles.savedFile}>
          <Text style={styles.savedFileTitle}>Latest saved audio file</Text>
          <Text style={styles.savedFileUri}>{savedFileUri}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#11111B",
    paddingHorizontal: 22,
  },
  header: {
    marginTop: 65,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "#A78BFA",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 2,
  },
  subtitle: {
    color: "#9292A8",
    fontSize: 12,
    marginTop: 6,
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#29243E",
    justifyContent: "center",
    alignItems: "center",
  },
  profileText: {
    color: "#C4B5FD",
    fontSize: 17,
    fontWeight: "700",
  },
  welcome: {
    marginTop: 42,
    marginBottom: 28,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "800",
  },
  welcomeDescription: {
    color: "#9292A8",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },
  recordCard: {
    backgroundColor: "#201B32",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },
  recordIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#332653",
    justifyContent: "center",
    alignItems: "center",
  },
  microphone: {
    fontSize: 32,
  },
  recordTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 18,
  },
  recordDescription: {
    color: "#A5A0B5",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    gap: 10,
  },
  recordingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#EF4444",
  },
  timer: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  recordButton: {
    backgroundColor: "#8B5CF6",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 14,
    marginTop: 24,
    width: "100%",
    alignItems: "center",
  },
  stopButton: {
    backgroundColor: "#EF4444",
  },
  disabledButton: {
    opacity: 0.6,
  },
  recordButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },
  recordingCount: {
    color: "#9292A8",
    fontSize: 12,
  },
  emptyState: {
    backgroundColor: "#1A1927",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginTop: 18,
    marginBottom: 30,
  },
  emptyIcon: {
    color: "#A78BFA",
    fontSize: 38,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 15,
  },
  emptyDescription: {
    color: "#9292A8",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },
  savedFile: {
    backgroundColor: "#201B32",
    padding: 16,
    borderRadius: 14,
    marginBottom: 30,
  },
  savedFileTitle: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  savedFileUri: {
    color: "#D1D5DB",
    fontSize: 11,
  },
});
