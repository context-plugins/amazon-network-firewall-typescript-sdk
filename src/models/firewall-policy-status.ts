import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the firewall policy. You can retrieve this for a firewall policy by calling
 * DescribeFirewallPolicy and providing the firewall policy's name or ARN.
 */
export const FirewallPolicyStatus = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Updating: "UPDATING",
} as const;
export type FirewallPolicyStatus =
  | (typeof FirewallPolicyStatus)[keyof typeof FirewallPolicyStatus]
  | (string & {});

export const firewallPolicyStatusSchema: EnumSchema<FirewallPolicyStatus> =
  s.enumOf<FirewallPolicyStatus>(FirewallPolicyStatus);
