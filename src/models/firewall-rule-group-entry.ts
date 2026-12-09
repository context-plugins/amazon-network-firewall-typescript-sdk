import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallRuleGroupSchema, type FirewallRuleGroup } from "./firewall-rule-group.js";

export type FirewallRuleGroupEntry = {
  /**
   * The priority of the rule group entry within the firewall section. Network Firewall evaluates
   * the firewall section's entries in order of increasing priority value. Each entry in the
   * firewall section must have a unique priority.
   */
  priority?: number;
  /**
   * The Amazon Resource Name (ARN) of an existing firewall engine rule group to reference in this
   * entry. Provide either ResourceArn to reference an existing rule group or InlineRuleGroup to
   * embed a rule group in the policy.
   */
  resourceArn?: string;
  inlineRuleGroup?: FirewallRuleGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallRuleGroupEntrySchema: Schema<FirewallRuleGroupEntry> = s.object<FirewallRuleGroupEntry>(
  {
    priority: s.optional(s.int()),
    resourceArn: s.optional(s.string()),
    inlineRuleGroup: s.optional(s.lazy(() => firewallRuleGroupSchema)),
    _keysMap: {
      priority: "Priority",
      resourceArn: "ResourceArn",
      inlineRuleGroup: "InlineRuleGroup",
    },
  },
  { additionalProperties: s.json() },
);
