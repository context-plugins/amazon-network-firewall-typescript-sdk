import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of the rule group. Valid values are: STATELESS - Stateless rules, for use in a
 * Classic Network Firewall policy. STATEFUL - Stateful rules, for use in a Classic Network Firewall
 * policy. FIREWALL - Firewall engine rules, for use in a Next Generation policy. IPS - IPS engine
 * rules, for use in a Next Generation policy. This setting is required for requests that do not
 * include the RuleGroupARN.
 */
export const TypeStateful = {
  Stateless: "STATELESS",
  Stateful: "STATEFUL",
  StatefulDomain: "STATEFUL_DOMAIN",
  Firewall: "FIREWALL",
  Ips: "IPS",
} as const;
export type TypeStateful = (typeof TypeStateful)[keyof typeof TypeStateful] | (string & {});

export const typeStatefulSchema: EnumSchema<TypeStateful> = s.enumOf<TypeStateful>(TypeStateful);
