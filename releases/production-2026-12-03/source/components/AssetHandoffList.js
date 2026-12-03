import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../styles/theme";

export default function AssetHandoffList({
  requests = [], userId, onOpen, error, loading = false, emptyText = "No pending handoffs.",
}) {
  return (
    <View style={styles.list}>
      <Text style={styles.title}>Incoming & outgoing handoffs</Text>
      {error && <Text accessibilityRole="alert" style={styles.error}>Handoffs could not load. Refresh to try again.</Text>}
      {loading ? <Text style={styles.hint}>Loading handoffs…</Text> : !error && !requests.length && !!emptyText && (
        <Text style={styles.hint}>{emptyText}</Text>
      )}
      {requests.map(request => {
        const incoming = request.to_user_id === userId && request.from_user_id !== userId;
        const details = (
          <View style={styles.details}>
            <Text style={styles.name}>{request.payload?.asset_name || request.payload?.asset_identity?.name || "Asset handoff"}</Text>
            <Text style={styles.hint}>{incoming ? "Incoming · review and accept or decline" : "Handoff pending · awaiting acceptance"}</Text>
            {!incoming && !!request.to_email && <Text style={styles.hint}>Recipient: {request.to_email}</Text>}
            <Text style={styles.hint}>{incoming ? "Ownership changes only after you accept." : "Still yours in Active until accepted. After acceptance, your ownership history is retained in Archived."}</Text>
          </View>
        );
        return incoming ? (
          <TouchableOpacity key={request.id} accessibilityRole="button" onPress={() => onOpen(request)} style={styles.card}>
            {details}
            <Text style={styles.link}>Review →</Text>
          </TouchableOpacity>
        ) : (
          <View key={request.id} style={styles.card}>{details}</View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12, marginVertical: 12 },
  title: { fontSize: 17, fontWeight: "700", color: colors.brandNavy },
  hint: { fontSize: 13, lineHeight: 20, color: colors.textMuted },
  error: { fontSize: 13, color: colors.danger },
  card: { padding: 16, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: "#fff", flexDirection: "row", gap: 12, alignItems: "center" },
  details: { flex: 1 },
  name: { fontSize: 15, fontWeight: "600", color: colors.textPrimary },
  link: { fontSize: 13, fontWeight: "600", color: colors.brandBlue },
});
