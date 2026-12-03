import React, { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AssetActionDialog from "./AssetActionDialog";
import { colors, radius, spacing } from "../styles/theme";

export default function RemoveAssetDialog({
  assetName, description, onClose, onConfirm, onRemoved, onContinue, workspaceOnly,
}) {
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const remove = async () => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await onConfirm();
    } catch (err) {
      setError(err?.message || "Could not remove this asset. Try again.");
      running.current = false;
      setBusy(false);
      return;
    }
    onClose();
    onRemoved?.();
  };

  const openFleet = () => {
    onClose();
    onContinue();
  };

  return (
    <AssetActionDialog title={workspaceOnly || onContinue ? "Remove from workspace" : "Remove from Keepr"} onClose={onClose} busy={busy}>
      <Text style={styles.name}>{assetName}</Text>
      <Text style={styles.description}>{description}</Text>
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <View style={styles.actions}>
        <TouchableOpacity accessibilityRole="button" disabled={busy} onPress={onClose} style={styles.button}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" disabled={busy} onPress={onContinue ? openFleet : remove} style={[styles.button, onContinue ? styles.primary : styles.danger]}>
          <Text style={styles.confirm}>{onContinue ? "Open Fleet" : busy ? "Removing…" : "Remove"}</Text>
        </TouchableOpacity>
      </View>
    </AssetActionDialog>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 16, fontWeight: "700", color: colors.textPrimary },
  description: { marginTop: spacing.sm, fontSize: 14, lineHeight: 21, color: colors.textSecondary },
  error: { marginTop: spacing.sm, color: colors.danger },
  actions: { flexDirection: "row", justifyContent: "flex-end", gap: spacing.sm, marginTop: spacing.lg },
  button: { paddingHorizontal: spacing.md, minHeight: 44, justifyContent: "center", borderRadius: radius.md },
  primary: { backgroundColor: colors.brandBlue },
  danger: { backgroundColor: colors.danger },
  cancel: { color: colors.textPrimary, fontWeight: "600" },
  confirm: { color: "#fff", fontWeight: "700" },
});
