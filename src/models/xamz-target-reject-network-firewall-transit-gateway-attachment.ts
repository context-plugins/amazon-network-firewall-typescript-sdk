import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRejectNetworkFirewallTransitGatewayAttachment = {
  NetworkFirewall20201112RejectNetworkFirewallTransitGatewayAttachment:
    "NetworkFirewall_20201112.RejectNetworkFirewallTransitGatewayAttachment",
} as const;
export type XAmzTargetRejectNetworkFirewallTransitGatewayAttachment =
  | (typeof XAmzTargetRejectNetworkFirewallTransitGatewayAttachment)[keyof typeof XAmzTargetRejectNetworkFirewallTransitGatewayAttachment]
  | (string & {});

export const xAmzTargetRejectNetworkFirewallTransitGatewayAttachmentSchema: EnumSchema<XAmzTargetRejectNetworkFirewallTransitGatewayAttachment> =
  s.enumOf<XAmzTargetRejectNetworkFirewallTransitGatewayAttachment>(
    XAmzTargetRejectNetworkFirewallTransitGatewayAttachment,
  );
