import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallContainerAssociationApi = {
  NetworkFirewall20201112CreateContainerAssociation: "NetworkFirewall_20201112.CreateContainerAssociation",
} as const;
export type XAmzTargetAwsNetworkFirewallContainerAssociationApi =
  | (typeof XAmzTargetAwsNetworkFirewallContainerAssociationApi)[keyof typeof XAmzTargetAwsNetworkFirewallContainerAssociationApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallContainerAssociationApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallContainerAssociationApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallContainerAssociationApi>(
    XAmzTargetAwsNetworkFirewallContainerAssociationApi,
  );
