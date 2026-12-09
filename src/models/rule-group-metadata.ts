import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleGroupMetadata = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it.
   */
  name?: string;
  /** The Amazon Resource Name (ARN) of the rule group. */
  arn?: string;
  /** The name of the Amazon Web Services Marketplace seller that provides this rule group. */
  vendorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleGroupMetadataSchema: Schema<RuleGroupMetadata> = s.object<RuleGroupMetadata>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    vendorName: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      vendorName: "VendorName",
    },
  },
  { additionalProperties: s.json() },
);
