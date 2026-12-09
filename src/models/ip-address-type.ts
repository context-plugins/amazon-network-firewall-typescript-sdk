import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The subnet's IP address type. You can't change the IP address type after you create the subnet.
 */
export const IpAddressType = {
  Dualstack: "DUALSTACK",
  Ipv4: "IPV4",
  Ipv6: "IPV6",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
