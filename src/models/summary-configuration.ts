import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleOptionSummaryConfigurationSchema,
  type RuleOptionSummaryConfiguration,
} from "./rule-option-summary-configuration.js";

export type SummaryConfiguration = {
  /** Specifies the selected rule options returned by DescribeRuleGroupSummary. */
  ruleOptions?: RuleOptionSummaryConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryConfigurationSchema: Schema<SummaryConfiguration> = s.object<SummaryConfiguration>(
  {
    ruleOptions: s.optional(s.array(s.lazy(() => ruleOptionSummaryConfigurationSchema))),
    _keysMap: {
      ruleOptions: "RuleOptions",
    },
  },
  { additionalProperties: s.json() },
);
