import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallEncryptionConfiguration = {
  NetworkFirewall20201112UpdateFirewallEncryptionConfiguration:
    "NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration",
} as const;
export type XAmzTargetUpdateFirewallEncryptionConfiguration =
  | (typeof XAmzTargetUpdateFirewallEncryptionConfiguration)[keyof typeof XAmzTargetUpdateFirewallEncryptionConfiguration]
  | (string & {});

export const xAmzTargetUpdateFirewallEncryptionConfigurationSchema: EnumSchema<XAmzTargetUpdateFirewallEncryptionConfiguration> =
  s.enumOf<XAmzTargetUpdateFirewallEncryptionConfiguration>(XAmzTargetUpdateFirewallEncryptionConfiguration);
