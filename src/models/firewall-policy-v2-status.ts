import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the Next Generation policy. A policy must be in the ACTIVE state before you
 * can use it in a firewall.
 */
export const FirewallPolicyV2Status = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Updating: "UPDATING",
} as const;
export type FirewallPolicyV2Status =
  | (typeof FirewallPolicyV2Status)[keyof typeof FirewallPolicyV2Status]
  | (string & {});

export const firewallPolicyV2StatusSchema: EnumSchema<FirewallPolicyV2Status> =
  s.enumOf<FirewallPolicyV2Status>(FirewallPolicyV2Status);
