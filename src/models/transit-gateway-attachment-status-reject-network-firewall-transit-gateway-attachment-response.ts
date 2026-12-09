import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the transit gateway attachment. Valid values are: CREATING - The attachment
 * is being created DELETING - The attachment is being deleted DELETED - The attachment has been
 * deleted FAILED - The attachment creation has failed and cannot be recovered ERROR - The
 * attachment is in an error state that might be recoverable READY - The attachment is active and
 * processing traffic PENDING_ACCEPTANCE - The attachment is waiting to be accepted REJECTING - The
 * attachment is in the process of being rejected REJECTED - The attachment has been rejected For
 * information about troubleshooting
 */
export const TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
  Error: "ERROR",
  Ready: "READY",
  PendingAcceptance: "PENDING_ACCEPTANCE",
  Rejecting: "REJECTING",
  Rejected: "REJECTED",
} as const;
export type TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse =
  | (typeof TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse)[keyof typeof TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse]
  | (string & {});

export const transitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponseSchema: EnumSchema<TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse> =
  s.enumOf<TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse>(
    TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse,
  );
