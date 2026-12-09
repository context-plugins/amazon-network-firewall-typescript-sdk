import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleMetadata = {
  /**
   * Specifies whether the rule is active. The default is TRUE. When you set this to FALSE, Network
   * Firewall keeps the rule in the rule group but doesn't evaluate it against traffic and doesn't
   * count it toward the rule group's consumed capacity.
   */
  ruleEnabled?: boolean;
  /**
   * A description of the rule, up to 512 characters. The description can span multiple lines. A
   * description line can't itself look like a firewall rule; to disable a rule, set RuleEnabled to
   * FALSE instead.
   */
  ruleDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleMetadataSchema: Schema<RuleMetadata> = s.object<RuleMetadata>(
  {
    ruleEnabled: s.optional(s.boolean()),
    ruleDescription: s.optional(s.string()),
    _keysMap: {
      ruleEnabled: "RuleEnabled",
      ruleDescription: "RuleDescription",
    },
  },
  { additionalProperties: s.json() },
);
