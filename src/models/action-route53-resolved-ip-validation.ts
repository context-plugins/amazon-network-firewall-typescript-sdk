import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that Network Firewall takes for a connection whose destination IP address fails
 * resolved IP validation. A destination IP address fails validation when the Route 53 Resolver
 * didn't return it in a DNS response in an associated VPC. Valid values are the following: ALERT –
 * Tags the matching connection in the firewall's flow logs without blocking it, when you enable
 * logging. Use this to observe the effect of resolved IP validation before you enforce it. DROP –
 * Silently blocks the connection without sending any response to the client. REJECT – Blocks the
 * connection and sends a TCP reset (
 */
export const ActionRoute53ResolvedIpValidation = {
  Reject: "REJECT",
  Drop: "DROP",
  Alert: "ALERT",
} as const;
export type ActionRoute53ResolvedIpValidation =
  | (typeof ActionRoute53ResolvedIpValidation)[keyof typeof ActionRoute53ResolvedIpValidation]
  | (string & {});

export const actionRoute53ResolvedIpValidationSchema: EnumSchema<ActionRoute53ResolvedIpValidation> =
  s.enumOf<ActionRoute53ResolvedIpValidation>(ActionRoute53ResolvedIpValidation);
