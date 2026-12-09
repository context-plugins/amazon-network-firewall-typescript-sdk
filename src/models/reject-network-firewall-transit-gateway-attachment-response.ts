import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponseSchema,
  type TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse,
} from "./transit-gateway-attachment-status-reject-network-firewall-transit-gateway-attachment-response.js";

export type RejectNetworkFirewallTransitGatewayAttachmentResponse = {
  /** The unique identifier of the transit gateway attachment that was rejected. */
  transitGatewayAttachmentId: string;
  /**
   * The current status of the transit gateway attachment. Valid values are: CREATING - The
   * attachment is being created DELETING - The attachment is being deleted DELETED - The attachment
   * has been deleted FAILED - The attachment creation has failed and cannot be recovered ERROR -
   * The attachment is in an error state that might be recoverable READY - The attachment is active
   * and processing traffic PENDING_ACCEPTANCE - The attachment is waiting to be accepted REJECTING
   * - The attachment is in the process of being rejected REJECTED - The attachment has been
   * rejected For information about troubleshooting
   */
  transitGatewayAttachmentStatus: TransitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectNetworkFirewallTransitGatewayAttachmentResponseSchema: Schema<RejectNetworkFirewallTransitGatewayAttachmentResponse> =
  s.object<RejectNetworkFirewallTransitGatewayAttachmentResponse>(
    {
      transitGatewayAttachmentId: s.string(),
      transitGatewayAttachmentStatus:
        transitGatewayAttachmentStatusRejectNetworkFirewallTransitGatewayAttachmentResponseSchema,
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayAttachmentStatus: "TransitGatewayAttachmentStatus",
      },
    },
    { additionalProperties: s.json() },
  );
