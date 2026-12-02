import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { Recording } from "../types/recording";

type RecordingPlayerProps = {
  recording: Recording;
  onClose: () => void;
};

export default function RecordingPlayer({
  recording,
  onClose,
}: RecordingPlayerProps) {
  const player = useAudioPlayer(recording.uri, {
    updateInterval: 250,
  });

  const status = useAudioPlayerStatus(player);

  const duration = status.duration || recording.durationMillis / 1000;

  const formatTime = (seconds: number) => {
    const totalSeconds = Math.floor(seconds);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const handlePlayPause = async () => {
    try {
      if (status.playing) {
        player.pause();
        return;
      }

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });

      player.play();
    } catch (error) {
      console.error("Playback error:", error);

      Alert.alert(
        "Playback failed",
        error instanceof Error
          ? error.message
          : "Could not play this recording.",
      );
    }
  };

  const handleSeek = async (seconds: number) => {
    const newPosition = Math.max(
      0,
      Math.min(status.currentTime + seconds, duration),
    );

    try {
      await player.seekTo(newPosition);
    } catch (error) {
      console.error("Seek error:", error);
      Alert.alert("Playback error", "Could not change the playback position.");
    }
  };

  const progress =
    duration > 0 ? Math.min((status.currentTime / duration) * 100, 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>♫</Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.title}>Now Playing</Text>
          <Text style={styles.name} numberOfLines={1}>
            {recording.name}
          </Text>
        </View>

        <Pressable onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.timeRow}>
          <Text style={styles.time}>{formatTime(status.currentTime)}</Text>
          <Text style={styles.time}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable
          style={styles.skipButton}
          onPress={() => handleSeek(-10)}
          disabled={!status.isLoaded}
        >
          <Text style={styles.skipText}>-10s</Text>
        </Pressable>

        <Pressable
          style={[styles.playButton, !status.isLoaded && styles.disabledButton]}
          onPress={handlePlayPause}
          disabled={!status.isLoaded}
        >
          <Text style={styles.playText}>
            {status.isBuffering ? "..." : status.playing ? "Ⅱ" : "▶"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.skipButton}
          onPress={() => handleSeek(10)}
          disabled={!status.isLoaded}
        >
          <Text style={styles.skipText}>+10s</Text>
        </Pressable>
      </View>

      {!status.isLoaded && (
        <Text style={styles.loadingText}>Loading audio...</Text>
      )}

      {status.error && <Text style={styles.errorText}>{status.error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#252238",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#51416F",
    padding: 18,
    marginBottom: 20,
  },
  heading: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#30264D",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    color: "#A78BFA",
    fontSize: 25,
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: "#A78BFA",
    fontSize: 12,
    fontWeight: "700",
  },
  name: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    color: "#9999AD",
    fontSize: 18,
  },
  progressContainer: {
    marginTop: 25,
  },
  progressBackground: {
    height: 6,
    backgroundColor: "#454052",
    borderRadius: 5,
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    backgroundColor: "#A78BFA",
    borderRadius: 5,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 9,
  },
  time: {
    color: "#9999AD",
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 35,
    marginTop: 22,
  },
  skipButton: {
    padding: 12,
  },
  skipText: {
    color: "#D8CCFF",
    fontSize: 14,
    fontWeight: "700",
  },
  playButton: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#8B5CF6",
    alignItems: "center",
    justifyContent: "center",
  },
  playText: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.5,
  },
  loadingText: {
    color: "#9999AD",
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
  },
  errorText: {
    color: "#F87171",
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
  },
});
