import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchAttributesSchema, type MatchAttributes } from "./match-attributes.js";

export type RuleDefinition = {
  matchAttributes: MatchAttributes;
  /**
   * The actions to take on a packet that matches one of the stateless rule definition's match
   * attributes. You must specify a standard action and you can add custom actions. Network Firewall
   * only forwards a packet for stateful rule inspection if you specify aws:forward_to_sfe for a
   * rule that the packet matches, or if the packet doesn't match any stateless rule and you specify
   * aws:forward_to_sfe for the StatelessDefaultActions setting for the FirewallPolicy. For every
   * rule, you must specify exactly one of the following standard actions. aws:pass - Discontinues
   * all inspection of the packet and permit
   */
  actions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleDefinitionSchema: Schema<RuleDefinition> = s.object<RuleDefinition>(
  {
    matchAttributes: matchAttributesSchema,
    actions: s.array(s.string()),
    _keysMap: {
      matchAttributes: "MatchAttributes",
      actions: "Actions",
    },
  },
  { additionalProperties: s.json() },
);
