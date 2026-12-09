import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi = {
  NetworkFirewall20201112CreateVpcEndpointAssociation:
    "NetworkFirewall_20201112.CreateVpcEndpointAssociation",
} as const;
export type XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi =
  | (typeof XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi)[keyof typeof XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallVpcEndpointAssociationApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi>(
    XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi,
  );
