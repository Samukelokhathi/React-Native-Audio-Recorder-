
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  getRecordings,
  saveRecording,
} from "../services/recordingService";
import { Recording } from "../types/recording";

export default function Index() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const audioRecorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    directory: "document",
  });

  const recorderState = useAudioRecorderState(audioRecorder, 250);

  useEffect(() => {
    loadRecordings();
  }, []);

  const loadRecordings = async () => {
    try {
      const savedRecordings = await getRecordings();
      setRecordings(savedRecordings);
    } catch (error) {
      console.error("Load recordings error:", error);
      Alert.alert("Error", "Could not load your recordings.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const filteredRecordings = recordings.filter((recording) =>
    recording.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const startRecording = async () => {
    try {
      setIsProcessing(true);

      const permission =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Microphone permission required",
          "Please allow Voice Journal to access your microphone in your phone settings."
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
      console.error("Start recording error:", error);

      Alert.alert(
        "Recording failed",
        error instanceof Error
          ? error.message
          : "Could not start recording."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const stopRecording = async () => {
    try {
      setIsProcessing(true);

      const durationMillis = recorderState.durationMillis;

      await audioRecorder.stop();

      const fileUri = audioRecorder.uri;

      if (!fileUri) {
        throw new Error("The recording file could not be found.");
      }

      const newRecording: Recording = {
        id: Date.now().toString(),
        name: `Recording ${new Date().toLocaleString()}`,
        uri: fileUri,
        durationMillis,
        createdAt: new Date().toISOString(),
      };

      await saveRecording(newRecording);

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });

      setRecordings((currentRecordings) => [
        newRecording,
        ...currentRecordings,
      ]);

      Alert.alert("Recording saved", "Your recording has been saved.");
    } catch (error) {
      console.error("Stop recording error:", error);

      Alert.alert(
        "Saving failed",
        error instanceof Error
          ? error.message
          : "Could not save recording."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRecording = () => {
    if (isProcessing) {
      return;
    }

    if (recorderState.isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>VOICE JOURNAL</Text>

      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Your voice,</Text>
        <Text style={styles.headingAccent}>your memories.</Text>
        <Text style={styles.subtitle}>
          Capture your thoughts whenever inspiration comes.
        </Text>
      </View>

      <View style={styles.recorderCard}>
        <View style={styles.microphoneCircle}>
          <Text style={styles.microphone}>🎙️</Text>
        </View>

        <Text style={styles.recorderTitle}>
          {recorderState.isRecording
            ? "Recording in progress"
            : "Ready to record?"}
        </Text>

        <Text style={styles.recorderSubtitle}>
          {recorderState.isRecording
            ? "Speak clearly. Your voice is being captured."
            : "Tap the button below to start a new recording."}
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
          {isProcessing ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.recordButtonText}>
              {recorderState.isRecording
                ? "Stop Recording"
                : "Start Recording"}
            </Text>
          )}
        </Pressable>
      </View>

      <View style={styles.libraryContainer}>
        <View style={styles.libraryHeading}>
          <Text style={styles.sectionTitle}>My Recordings</Text>
          <Text style={styles.recordingCount}>
            {recordings.length}
          </Text>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search your recordings..."
          placeholderTextColor="#77778A"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          clearButtonMode="while-editing"
        />

        {isLoading ? (
          <ActivityIndicator color="#A78BFA" />
        ) : filteredRecordings.length > 0 ? (
          filteredRecordings.map((recording) => (
            <View key={recording.id} style={styles.savedCard}>
              <View style={styles.savedIcon}>
                <Text style={styles.savedIconText}>♫</Text>
              </View>

              <View style={styles.savedDetails}>
                <Text style={styles.savedTitle}>
                  {recording.name}
                </Text>

                <Text style={styles.savedSubtitle}>
                  {formatTime(recording.durationMillis)} ·{" "}
                  {new Date(recording.createdAt).toLocaleDateString()} ·{" "}
                  {new Date(recording.createdAt).toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>♫</Text>

            <Text style={styles.emptyTitle}>
              {searchQuery.trim()
                ? "No recordings found"
                : "No recordings yet"}
            </Text>

            <Text style={styles.emptySubtitle}>
              {searchQuery.trim()
                ? "Try searching with another recording name."
                : "Your saved recordings will appear here."}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#11111B",
    padding: 24,
    paddingTop: 65,
  },
  logo: {
    color: "#A78BFA",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 3,
  },
  headingContainer: {
    marginTop: 45,
    marginBottom: 30,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
  },
  headingAccent: {
    color: "#A78BFA",
    fontSize: 34,
    fontWeight: "800",
  },
  subtitle: {
    color: "#9999AD",
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
  },
  recorderCard: {
    backgroundColor: "#1D1D2C",
    borderRadius: 24,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#343448",
  },
  microphoneCircle: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: "#30264D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  microphone: {
    fontSize: 43,
  },
  recorderTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  recorderSubtitle: {
    color: "#9999AD",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 9,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    gap: 9,
  },
  recordingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#EF4444",
  },
  timer: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  recordButton: {
    backgroundColor: "#8B5CF6",
    width: "100%",
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 28,
  },
  stopButton: {
    backgroundColor: "#DC4545",
  },
  disabledButton: {
    opacity: 0.6,
  },
  recordButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  libraryContainer: {
    marginTop: 38,
  },
  libraryHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  recordingCount: {
    color: "#A78BFA",
    fontSize: 14,
    fontWeight: "700",
  },
  searchInput: {
    backgroundColor: "#1D1D2C",
    borderWidth: 1,
    borderColor: "#343448",
    borderRadius: 14,
    padding: 15,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 18,
  },
  emptyCard: {
    backgroundColor: "#1D1D2C",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#343448",
  },
  emptyIcon: {
    color: "#A78BFA",
    fontSize: 35,
    marginBottom: 10,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: "#9999AD",
    fontSize: 13,
    marginTop: 7,
    textAlign: "center",
  },
  savedCard: {
    backgroundColor: "#1D1D2C",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#343448",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  savedIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#30264D",
    alignItems: "center",
    justifyContent: "center",
  },
  savedIconText: {
    color: "#A78BFA",
    fontSize: 24,
  },
  savedDetails: {
    flex: 1,
    marginLeft: 13,
  },
  savedTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  savedSubtitle: {
    color: "#9999AD",
    fontSize: 12,
    marginTop: 5,
  },
});
