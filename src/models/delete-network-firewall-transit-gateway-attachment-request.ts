import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkFirewallTransitGatewayAttachmentRequest = {
  /** Required. The unique identifier of the transit gateway attachment to delete. */
  transitGatewayAttachmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkFirewallTransitGatewayAttachmentRequestSchema: Schema<DeleteNetworkFirewallTransitGatewayAttachmentRequest> =
  s.object<DeleteNetworkFirewallTransitGatewayAttachmentRequest>(
    {
      transitGatewayAttachmentId: s.string(),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
      },
    },
    { additionalProperties: s.json() },
  );
