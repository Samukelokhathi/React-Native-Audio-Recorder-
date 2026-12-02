
import { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type RenameRecordingModalProps = {
  visible: boolean;
  currentName: string;
  onClose: () => void;
  onSave: (newName: string) => void;
};

export default function RenameRecordingModal({
  visible,
  currentName,
  onClose,
  onSave,
}: RenameRecordingModalProps) {
  const [name, setName] = useState(currentName);

  useEffect(() => {
    if (visible) {
      setName(currentName);
    }
  }, [visible, currentName]);

  const handleSave = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onSave(trimmedName);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <Text style={styles.title}>Rename Recording</Text>

          <Text style={styles.subtitle}>
            Give your voice note a meaningful name.
          </Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Recording name"
            placeholderTextColor="#77778A"
            autoFocus
            maxLength={60}
          />

          <View style={styles.actions}>
            <Pressable
              style={styles.cancelButton}
              onPress={onClose}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>

            <Pressable
              style={[
                styles.saveButton,
                !name.trim() && styles.disabledButton,
              ]}
              onPress={handleSave}
              disabled={!name.trim()}
            >
              <Text style={styles.saveText}>Save Name</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    backgroundColor: "#1D1D2C",
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: "#343448",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
  },
  subtitle: {
    color: "#9999AD",
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
  input: {
    backgroundColor: "#11111B",
    borderWidth: 1,
    borderColor: "#51416F",
    borderRadius: 12,
    padding: 14,
    color: "#FFFFFF",
    marginTop: 22,
    fontSize: 15,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 22,
  },
  cancelButton: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 11,
    backgroundColor: "#343448",
  },
  cancelText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  saveButton: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 11,
    backgroundColor: "#8B5CF6",
  },
  saveText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.5,
  },
});
