import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import AssetActionDialog from "./AssetActionDialog";
import { reviewedOwnerHandoffs } from "../lib/reviewedOwnerHandoff";
import { colors, radius, spacing } from "../styles/theme";

const validEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

function Button({ label, onPress, disabled, primary }) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} disabled={disabled}
      style={[styles.button, primary && styles.primary, disabled && styles.disabled]}>
      <Text style={[styles.buttonText, primary && styles.primaryText]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function ReviewedOwnerTransferModal({ assetId, assetName, assetKac, onClose }) {
  const [email, setEmail] = useState("");
  const [review, setReview] = useState(null);
  const [availableReview, setAvailableReview] = useState(null);
  const [selected, setSelected] = useState([]);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const inFlight = useRef(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    setReview(null);
    setAvailableReview(null);
    setSelected([]);
    reviewedOwnerHandoffs.review(assetId)
      .then(result => {
        if (!mounted) return;
        setPending(result?.pending || null);
        if (result?.version && Array.isArray(result.records)) {
          setAvailableReview(result);
          setSelected(result.records.filter(record => record.required));
        }
      })
      .catch(err => { if (mounted) setError(err.message || "Could not check transfer availability."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [assetId, attempt]);

  const execute = async (operation) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await operation();
    } catch (err) {
      setError(err.message || "The handoff could not be saved.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const send = () => execute(async () => {
    const selectedIds = kind => selected.filter(record => record.kind === kind).map(record => record.id);
    const result = await reviewedOwnerHandoffs.send({
      assetId,
      email,
      version: review.version,
      attachmentIds: selectedIds("attachment"),
      serviceIds: selectedIds("service"),
      timelineIds: selectedIds("timeline"),
    });
    setPending(result);
    setReview(null);
  });

  const toggle = record => !record.required && setSelected(current => current.some(item => item.id === record.id && item.kind === record.kind)
    ? current.filter(item => item.id !== record.id || item.kind !== record.kind)
    : [...current, record]);

  return (
    <AssetActionDialog title={review ? "Review handoff" : "Transfer boat"} onClose={onClose} busy={busy}>
      <View style={styles.content}>
        <Text style={styles.title}>{assetName}</Text>
        {!!assetKac && <Text style={styles.detail}>Keepr Code {assetKac}</Text>}
        {loading && <ActivityIndicator color={colors.brandBlue} />}
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {!loading && pending && (
          <>
            <Text accessibilityRole="header" style={styles.title}>Handoff pending</Text>
            <Text style={styles.detail}>Waiting for {pending.email} to accept in Keepr → Handoffs. You remain the current owner and the boat stays in Active until they accept. You can withdraw this request before acceptance.</Text>
            <Text style={styles.detail}>After acceptance, the boat leaves your Active assets. Your ownership chapter and retained records stay in Archived; the next owner’s activity is private. Removing it from My Keepr is a separate step.</Text>
            <View style={styles.actions}>
              <Button label="Withdraw request" disabled={busy} onPress={() => execute(async () => {
                await reviewedOwnerHandoffs.respond(pending.id, "withdraw");
                setPending(null);
                setAttempt(value => value + 1);
              })} />
              <Button label="Done" onPress={onClose} disabled={busy} primary />
            </View>
          </>
        )}
        {!loading && !pending && !review && !!availableReview && (
          <>
            <Text style={styles.detail}>Enter the email of the receiving Keepr account.</Text>
            <TextInput style={styles.input} accessibilityLabel="Recipient email" value={email}
              autoCapitalize="none" autoCorrect={false} keyboardType="email-address"
              editable={!busy} onChangeText={setEmail} placeholder="name@example.com" />
            <View style={styles.actions}>
              <Button label="Review handoff" disabled={busy || !validEmail(email)} onPress={() => setReview(availableReview)} primary />
            </View>
          </>
        )}
        {!!review && (
          <>
            <Text style={styles.detail}>Recipient · {email.trim()}</Text>
            <Text style={styles.detail}>The boat keeps the same Keepr Code. Select the records the recipient may receive. Your private and unselected private records are not included. Already-public files remain public; transfer cannot recall existing links or downloaded copies.</Text>
            <Text style={styles.detail}>Sending creates a pending request; ownership changes only when the recipient accepts. After acceptance, your ownership chapter is retained in Archived. You will not see the next owner’s future records.</Text>
            <Text style={styles.detail}>{review.active_partner_count || 0} active dealer/OEM connections will receive the accepted new-owner update. Pending connections ({review.pending_partner_count || 0}) remain pending.</Text>
            {!!review.model_configuration && <Text style={styles.detail}>Model and equipment details travel with the boat. Your pricing, location, personal notes and previous public-story settings stay out of the handoff.</Text>}
            {review.records.length === 0 && <Text style={styles.detail}>There are no eligible records to include.</Text>}
            {review.records.map(record => {
              const checked = selected.some(item => item.id === record.id && item.kind === record.kind);
              return (
                <TouchableOpacity key={`${record.kind}:${record.id}`} accessibilityRole="checkbox"
                  accessibilityState={{ checked, disabled: busy || record.required }} disabled={busy || record.required}
                  style={[styles.button, checked && styles.selected]} onPress={() => toggle(record)}>
                  <Text style={styles.buttonText}>{checked ? "✓ " : ""}{record.title}</Text>
                  <Text style={styles.detail}>{record.required ? "Already public · included. Make the file private before excluding it." : record.kind === "attachment" ? "Document or photo" : "History summary"}</Text>
                </TouchableOpacity>
              );
            })}
            <View style={styles.actions}>
              <Button label="Back" disabled={busy} onPress={() => setAttempt(value => value + 1)} />
              <Button label={busy ? "Sending…" : "Send handoff"} disabled={busy} onPress={send} primary />
            </View>
          </>
        )}
        {loading && !busy && <Button label="Close" onPress={onClose} />}
        {!loading && error && !review && !pending && <Button label="Retry connection" onPress={() => setAttempt(value => value + 1)} disabled={busy} />}
      </View>
    </AssetActionDialog>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm },
  title: { color: colors.brandNavy, fontWeight: "700", fontSize: 16 },
  detail: { color: colors.textSecondary, lineHeight: 20, fontSize: 13 },
  error: { color: colors.danger, lineHeight: 20 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md, minHeight: 44 },
  actions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: spacing.sm, marginTop: spacing.sm },
  button: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, minHeight: 44, padding: spacing.sm, justifyContent: "center" },
  buttonText: { color: colors.brandNavy, fontWeight: "700" },
  primary: { backgroundColor: colors.brandBlue, borderColor: colors.brandBlue },
  primaryText: { color: "#fff" },
  disabled: { opacity: 0.55 },
  selected: { borderColor: colors.brandBlue, backgroundColor: colors.surfaceSubtle },
});
