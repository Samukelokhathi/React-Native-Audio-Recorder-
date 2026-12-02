
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";

export default function Index() {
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

        <Text style={styles.recordTitle}>Ready to record?</Text>

        <Text style={styles.recordDescription}>
          Your next great idea starts with a single recording.
        </Text>

        <Pressable style={styles.recordButton}>
          <Text style={styles.recordButtonText}>Start Recording</Text>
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
  recordButton: {
    backgroundColor: "#8B5CF6",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 14,
    marginTop: 24,
    width: "100%",
    alignItems: "center",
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
});
