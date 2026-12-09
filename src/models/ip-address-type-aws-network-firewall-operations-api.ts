import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the Firewall subnet in the Availability Zone. You can't change the IP
 * address type after you create the subnet.
 */
export const IpAddressTypeAwsNetworkFirewallOperationsApi = {
  Dualstack: "DUALSTACK",
  Ipv4: "IPV4",
  Ipv6: "IPV6",
} as const;
export type IpAddressTypeAwsNetworkFirewallOperationsApi =
  | (typeof IpAddressTypeAwsNetworkFirewallOperationsApi)[keyof typeof IpAddressTypeAwsNetworkFirewallOperationsApi]
  | (string & {});

export const ipAddressTypeAwsNetworkFirewallOperationsApiSchema: EnumSchema<IpAddressTypeAwsNetworkFirewallOperationsApi> =
  s.enumOf<IpAddressTypeAwsNetworkFirewallOperationsApi>(IpAddressTypeAwsNetworkFirewallOperationsApi);
