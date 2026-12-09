import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it
 * contains stateless rules. If it is stateful, it contains stateful rules.
 */
export const TypeListRuleGroupsRequest = {
  Stateless: "STATELESS",
  Stateful: "STATEFUL",
  StatefulDomain: "STATEFUL_DOMAIN",
  Firewall: "FIREWALL",
  Ips: "IPS",
} as const;
export type TypeListRuleGroupsRequest =
  | (typeof TypeListRuleGroupsRequest)[keyof typeof TypeListRuleGroupsRequest]
  | (string & {});

export const typeListRuleGroupsRequestSchema: EnumSchema<TypeListRuleGroupsRequest> =
  s.enumOf<TypeListRuleGroupsRequest>(TypeListRuleGroupsRequest);
