import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi = {
  NetworkFirewall20201112AcceptNetworkFirewallTransitGatewayAttachment:
    "NetworkFirewall_20201112.AcceptNetworkFirewallTransitGatewayAttachment",
} as const;
export type XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi =
  | (typeof XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi)[keyof typeof XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi>(
    XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi,
  );
