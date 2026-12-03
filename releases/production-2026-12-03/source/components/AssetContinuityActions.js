import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { colors, radius, spacing } from "../styles/theme";
import AssetActionDialog from "./AssetActionDialog";
import AssetLifecycleSettings from "./AssetLifecycleSettings";
import OwnerAssetRemoval from "./OwnerAssetRemoval";
import RemoveAssetDialog from "./RemoveAssetDialog";
import ReviewedOwnerTransferModal from "./ReviewedOwnerTransferModal";
import TransferOwnershipModal, { OemDeliveryTransferPortal } from "./TransferOwnershipModal";

const buttonDetails = {
  edit: ["Edit Asset", "create-outline"],
  remove: ["Remove", "trash-outline"],
  transfer: ["Transfer", "swap-horizontal-outline"],
  archive: ["Archive & restore", "archive-outline"],
};

const reviewedBoatTransfersEnabled = process.env.EXPO_PUBLIC_KEEPR_REVIEWED_TRANSFERS === "true";

export function AssetContinuityButton({ action, onPress }) {
  const [label, icon] = buttonDetails[action];
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.button}>
      <Ionicons name={icon} size={16} color={colors.textSecondary} />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function AssetContinuityActions({ asset, assetName, organizationId, workspaceRole, onOpenFleet }) {
  const { user } = useAuth();
  const [action, setAction] = useState(null);
  const [archiveBusy, setArchiveBusy] = useState(false);
  const isOwner = Boolean(user?.id && !organizationId && asset?.owner_id === user.id);
  if (!asset?.id || !user?.id || (!isOwner && !workspaceRole)) return null;

  const useReviewedTransfer = reviewedBoatTransfersEnabled && asset.type === "boat";
  const close = () => setAction(null);

  return (
    <View style={styles.actions}>
      <AssetContinuityButton action="transfer" onPress={() => setAction("transfer")} />
      {isOwner && <AssetContinuityButton action="archive" onPress={() => setAction("archive")} />}
      {(isOwner || onOpenFleet) && <AssetContinuityButton action="remove" onPress={() => setAction("remove")} />}
      {action === "transfer" && workspaceRole === "OEM" && organizationId && (
        <OemDeliveryTransferPortal
          key={`${asset.id}:${organizationId}`}
          assetId={asset.id} assetName={assetName} assetKac={asset.kac_id}
          organizationId={organizationId} onClose={close}
        />
      )}
      {action === "transfer" && isOwner && useReviewedTransfer && (
        <ReviewedOwnerTransferModal key={asset.id} onClose={close} assetId={asset.id} assetName={assetName} assetKac={asset.kac_id} />
      )}
      {action === "transfer" && isOwner && !useReviewedTransfer && (
        <TransferOwnershipModal visible previewOnly onClose={close} assetId={asset.id} assetType={asset.type} assetName={assetName} assetKac={asset.kac_id} />
      )}
      {action === "remove" && !isOwner && onOpenFleet && (
        <RemoveAssetDialog
          assetName={assetName}
          description="Open Fleet to review and remove this boat from the organization’s workspace."
          onClose={close}
          onContinue={onOpenFleet}
        />
      )}
      {action === "remove" && isOwner && (
        <OwnerAssetRemoval
          assetName={assetName}
          onClose={close}
          onTransfer={() => setAction("transfer")}
          onArchive={() => setAction("archive")}
        />
      )}
      {action === "archive" && isOwner && (
        <AssetActionDialog title="Archive & restore" onClose={close} busy={archiveBusy}>
          <Text style={styles.label}>{assetName}</Text>
          <AssetLifecycleSettings assetId={asset.id} whileOwned onBusyChange={setArchiveBusy} />
        </AssetActionDialog>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: "row", flexWrap: "wrap", flexShrink: 1, gap: spacing.sm },
  button: {
    flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: 44,
    paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.borderSubtle,
    borderRadius: radius.lg, backgroundColor: colors.surface,
  },
  label: { fontSize: 14, fontWeight: "600", color: colors.textPrimary },
});
