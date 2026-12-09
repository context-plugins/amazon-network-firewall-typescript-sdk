import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipsRuleGroupOverrideSchema, type IpsRuleGroupOverride } from "./ips-rule-group-override.js";
import { ipsRuleGroupSchema, type IpsRuleGroup } from "./ips-rule-group.js";

export type IpsRuleGroupEntry = {
  /**
   * The Amazon Resource Name (ARN) of an existing IPS engine rule group to reference in this entry.
   * Provide either ResourceArn to reference an existing rule group or InlineRuleGroup to embed a
   * rule group in the policy.
   */
  resourceArn?: string;
  inlineRuleGroup?: IpsRuleGroup;
  override?: IpsRuleGroupOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipsRuleGroupEntrySchema: Schema<IpsRuleGroupEntry> = s.object<IpsRuleGroupEntry>(
  {
    resourceArn: s.optional(s.string()),
    inlineRuleGroup: s.optional(s.lazy(() => ipsRuleGroupSchema)),
    override: s.optional(s.lazy(() => ipsRuleGroupOverrideSchema)),
    _keysMap: {
      resourceArn: "ResourceArn",
      inlineRuleGroup: "InlineRuleGroup",
      override: "Override",
    },
  },
  { additionalProperties: s.json() },
);
