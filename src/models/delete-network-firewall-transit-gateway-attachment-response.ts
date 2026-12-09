import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAttachmentStatusDeleteNetworkFirewallTransitGatewayAttachmentResponseSchema,
  type TransitGatewayAttachmentStatusDeleteNetworkFirewallTransitGatewayAttachmentResponse,
} from "./transit-gateway-attachment-status-delete-network-firewall-transit-gateway-attachment-response.js";

export type DeleteNetworkFirewallTransitGatewayAttachmentResponse = {
  /** The ID of the transit gateway attachment that was deleted. */
  transitGatewayAttachmentId: string;
  /**
   * The current status of the transit gateway attachment deletion process. Valid values are:
   * CREATING - The attachment is being created DELETING - The attachment is being deleted DELETED -
   * The attachment has been deleted FAILED - The attachment creation has failed and cannot be
   * recovered ERROR - The attachment is in an error state that might be recoverable READY - The
   * attachment is active and processing traffic PENDING_ACCEPTANCE - The attachment is waiting to
   * be accepted REJECTING - The attachment is in the process of being rejected REJECTED - The
   * attachment has been rejected
   */
  transitGatewayAttachmentStatus: TransitGatewayAttachmentStatusDeleteNetworkFirewallTransitGatewayAttachmentResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkFirewallTransitGatewayAttachmentResponseSchema: Schema<DeleteNetworkFirewallTransitGatewayAttachmentResponse> =
  s.object<DeleteNetworkFirewallTransitGatewayAttachmentResponse>(
    {
      transitGatewayAttachmentId: s.string(),
      transitGatewayAttachmentStatus:
        transitGatewayAttachmentStatusDeleteNetworkFirewallTransitGatewayAttachmentResponseSchema,
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayAttachmentStatus: "TransitGatewayAttachmentStatus",
      },
    },
    { additionalProperties: s.json() },
  );
