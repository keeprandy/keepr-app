import React from "react";
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../styles/theme";

export default function AssetActionDialog({ title, onClose, busy, children }) {
  const close = () => {
    if (!busy) onClose();
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <View style={styles.backdrop}>
        <View style={styles.card} accessibilityViewIsModal>
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>{title}</Text>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel="Close" onPress={close} disabled={busy}>
                <Ionicons name="close-outline" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1, backgroundColor: "rgba(15,23,42,0.45)", justifyContent: "center",
    alignItems: "center", paddingHorizontal: spacing.lg,
  },
  card: {
    width: "100%", maxWidth: 520, maxHeight: "85%", backgroundColor: colors.surface,
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.borderSubtle, padding: spacing.lg,
  },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.md },
  body: { flexShrink: 1 },
  bodyContent: { gap: 12, paddingBottom: 8 },
  title: { fontSize: 17, fontWeight: "800", color: colors.textPrimary },
});
