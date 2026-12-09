import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallRuleSchema, type FirewallRule } from "./firewall-rule.js";
import { rulesSourceListSchema, type RulesSourceList } from "./rules-source-list.js";

export type FirewallRulesSource = {
  /**
   * Firewall engine rules, provided as a single Suricata-compatible rule string in firewall mode.
   * Use this to provide rules that you've already written in the Suricata firewall-mode format. For
   * the rule format, see Rule groups for a firewall using a Next Generation policy in the Network
   * Firewall Developer Guide.
   */
  rulesString?: string;
  /**
   * An array of individual firewall engine rules, provided as structured rules rather than as a
   * rule string.
   */
  firewallRules?: FirewallRule[];
  rulesSourceList?: RulesSourceList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallRulesSourceSchema: Schema<FirewallRulesSource> = s.object<FirewallRulesSource>(
  {
    rulesString: s.optional(s.string()),
    firewallRules: s.optional(s.array(s.lazy(() => firewallRuleSchema))),
    rulesSourceList: s.optional(s.lazy(() => rulesSourceListSchema)),
    _keysMap: {
      rulesString: "RulesString",
      firewallRules: "FirewallRules",
      rulesSourceList: "RulesSourceList",
    },
  },
  { additionalProperties: s.json() },
);
