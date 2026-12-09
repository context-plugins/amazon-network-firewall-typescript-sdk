import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsNetworkFirewallOperationsApi = {
  NetworkFirewall20201112AssociateAvailabilityZones: "NetworkFirewall_20201112.AssociateAvailabilityZones",
} as const;
export type XAmzTargetAwsNetworkFirewallOperationsApi =
  | (typeof XAmzTargetAwsNetworkFirewallOperationsApi)[keyof typeof XAmzTargetAwsNetworkFirewallOperationsApi]
  | (string & {});

export const xAmzTargetAwsNetworkFirewallOperationsApiSchema: EnumSchema<XAmzTargetAwsNetworkFirewallOperationsApi> =
  s.enumOf<XAmzTargetAwsNetworkFirewallOperationsApi>(XAmzTargetAwsNetworkFirewallOperationsApi);
