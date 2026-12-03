import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AssetActionDialog from "./AssetActionDialog";
import { colors, radius, spacing } from "../styles/theme";

const reasons = [
  ["sale", "Sold or traded in", "End your ownership and keep eligible records. A handoff is optional if the recipient is known."],
  ["disposal", "Donated or disposed of", "End your ownership and keep eligible records without inviting a recipient."],
  ["archive", "I still own it", "Move it to Archived and keep your records, ownership, and existing sharing."],
  ["mistake", "Created by mistake", "A record created in error may need review if others already use or contribute to it."],
];

export default function OwnerAssetRemoval({ assetName, onClose, onTransfer, onArchive }) {
  const [reason, setReason] = useState(null);

  return (
    <AssetActionDialog title="Remove from active assets" onClose={onClose}>
      <Text style={styles.name}>{assetName}</Text>
      <Text style={styles.prompt}>Why are you removing this asset?</Text>
      <View accessibilityRole="radiogroup" style={styles.options}>
        {reasons.map(([key, label, detail]) => (
          <TouchableOpacity
            key={key} accessibilityRole="radio" accessibilityState={{ checked: reason === key }}
            onPress={() => setReason(key)}
            style={[styles.option, reason === key && styles.selected]}
          >
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.detail}>{detail}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {(reason === "sale" || reason === "disposal") && (
        <Text style={styles.notice}>Ending ownership is unavailable in this build. Your asset and records stay in your account.</Text>
      )}
      {reason === "mistake" && (
        <Text style={styles.notice}>Removing a mistaken entry is unavailable here until Keepr can check its connected records and relationships.</Text>
      )}
      <View style={styles.actions}>
        <TouchableOpacity accessibilityRole="button" onPress={onClose} style={styles.button}>
          <Text style={styles.label}>Cancel</Text>
        </TouchableOpacity>
        {reason === "archive" && (
          <TouchableOpacity accessibilityRole="button" onPress={onArchive} style={[styles.button, styles.primary]}>
            <Text style={styles.primaryText}>Review archive</Text>
          </TouchableOpacity>
        )}
        {reason === "sale" && (
          <TouchableOpacity accessibilityRole="button" onPress={onTransfer} style={[styles.button, styles.primary]}>
            <Text style={styles.primaryText}>Review handoff</Text>
          </TouchableOpacity>
        )}
      </View>
    </AssetActionDialog>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 16, fontWeight: "700", color: colors.textPrimary },
  prompt: { marginVertical: spacing.sm, fontSize: 14, color: colors.textSecondary },
  options: { gap: spacing.sm },
  option: { borderWidth: 1, borderColor: colors.borderSubtle, borderRadius: radius.md, padding: spacing.md, gap: spacing.xs },
  selected: { borderColor: colors.brandBlue, backgroundColor: colors.surfaceSubtle },
  label: { color: colors.textPrimary, fontWeight: "700" },
  detail: { color: colors.textSecondary, fontSize: 13, lineHeight: 19 },
  notice: { marginTop: spacing.md, color: colors.textSecondary, fontSize: 13, lineHeight: 19 },
  actions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: spacing.sm, marginTop: spacing.md },
  button: { justifyContent: "center", minHeight: 44, paddingHorizontal: spacing.md, borderRadius: radius.md },
  primary: { backgroundColor: colors.brandBlue },
  primaryText: { color: "#fff", fontWeight: "700" },
});
