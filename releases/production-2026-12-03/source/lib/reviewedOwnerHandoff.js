import { supabase } from "./supabaseClient";

export const isReviewedOwnerHandoff = item => item?.payload?.reviewed_owner_handoff === 1;

async function call(client, operation, parameters) {
  const { data, error } = await client.rpc(operation, parameters);
  if (error?.code === "PGRST202" || error?.code === "42883") {
    throw new Error("Reviewed boat transfers are unavailable on this server.");
  }
  if (error) throw error;
  return data;
}

export function createReviewedOwnerHandoffClient(client) {
  return {
    review: assetId => call(client, "review_owner_handoff_v1", { p_asset_id: assetId }),
    send: ({ assetId, email, version, attachmentIds, serviceIds, timelineIds }) =>
      call(client, "send_owner_handoff_v1", {
        p_asset_id: assetId,
        p_email: email.trim().toLowerCase(),
        p_review_version: version,
        p_attachment_ids: attachmentIds,
        p_service_ids: serviceIds,
        p_timeline_ids: timelineIds,
      }),
    read: requestId => call(client, "read_owner_handoff_v1", { p_request_id: requestId }),
    respond: (requestId, response) => call(client, "respond_owner_handoff_v1", {
      p_request_id: requestId,
      p_response: response,
    }),
  };
}

export const reviewedOwnerHandoffs = createReviewedOwnerHandoffClient(supabase);
