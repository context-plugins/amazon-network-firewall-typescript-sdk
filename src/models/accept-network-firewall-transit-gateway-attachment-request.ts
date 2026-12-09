import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptNetworkFirewallTransitGatewayAttachmentRequest = {
  /**
   * Required. The unique identifier of the transit gateway attachment to accept. This ID is
   * returned in the response when creating a transit gateway-attached firewall.
   */
  transitGatewayAttachmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptNetworkFirewallTransitGatewayAttachmentRequestSchema: Schema<AcceptNetworkFirewallTransitGatewayAttachmentRequest> =
  s.object<AcceptNetworkFirewallTransitGatewayAttachmentRequest>(
    {
      transitGatewayAttachmentId: s.string(),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
      },
    },
    { additionalProperties: s.json() },
  );
