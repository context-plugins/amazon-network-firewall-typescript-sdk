import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the policy's engines enforce their verdicts or only report them. In ENFORCE
 * mode, the firewall engine and IPS engine apply their verdicts to traffic. In MONITOR mode, the
 * engines evaluate traffic and generate logs and metrics, but don't block traffic, so you can
 * observe how a policy would behave before you enforce it. For more information, see Next
 * Generation policies in the Network Firewall Developer Guide.
 */
export const PolicyMode = {
  Enforce: "ENFORCE",
  Monitor: "MONITOR",
} as const;
export type PolicyMode = (typeof PolicyMode)[keyof typeof PolicyMode] | (string & {});

export const policyModeSchema: EnumSchema<PolicyMode> = s.enumOf<PolicyMode>(PolicyMode);
