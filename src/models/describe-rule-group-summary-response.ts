import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { summarySchema, type Summary } from "./summary.js";

export type DescribeRuleGroupSummaryResponse = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it.
   */
  ruleGroupName: string;
  /** A description of the rule group. */
  description?: string;
  summary?: Summary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleGroupSummaryResponseSchema: Schema<DescribeRuleGroupSummaryResponse> =
  s.object<DescribeRuleGroupSummaryResponse>(
    {
      ruleGroupName: s.string(),
      description: s.optional(s.string()),
      summary: s.optional(s.lazy(() => summarySchema)),
      _keysMap: {
        ruleGroupName: "RuleGroupName",
        description: "Description",
        summary: "Summary",
      },
    },
    { additionalProperties: s.json() },
  );
