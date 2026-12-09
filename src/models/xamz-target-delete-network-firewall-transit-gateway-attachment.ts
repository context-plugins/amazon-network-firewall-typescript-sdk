import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment = {
  NetworkFirewall20201112DeleteNetworkFirewallTransitGatewayAttachment:
    "NetworkFirewall_20201112.DeleteNetworkFirewallTransitGatewayAttachment",
} as const;
export type XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment =
  | (typeof XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment)[keyof typeof XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment]
  | (string & {});

export const xAmzTargetDeleteNetworkFirewallTransitGatewayAttachmentSchema: EnumSchema<XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment> =
  s.enumOf<XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment>(
    XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment,
  );
