import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of rule group you want a summary for. This is a required field. Valid value: STATEFUL
 * Note that STATELESS exists but is not currently supported. If you provide STATELESS, an exception
 * is returned.
 */
export const TypeAwsNetworkFirewallOperationsApi = {
  Stateless: "STATELESS",
  Stateful: "STATEFUL",
  StatefulDomain: "STATEFUL_DOMAIN",
  Firewall: "FIREWALL",
  Ips: "IPS",
} as const;
export type TypeAwsNetworkFirewallOperationsApi =
  | (typeof TypeAwsNetworkFirewallOperationsApi)[keyof typeof TypeAwsNetworkFirewallOperationsApi]
  | (string & {});

export const typeAwsNetworkFirewallOperationsApiSchema: EnumSchema<TypeAwsNetworkFirewallOperationsApi> =
  s.enumOf<TypeAwsNetworkFirewallOperationsApi>(TypeAwsNetworkFirewallOperationsApi);
