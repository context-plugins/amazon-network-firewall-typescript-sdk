import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleOptionSummaryConfiguration = {
  Sid: "SID",
  Msg: "MSG",
  Metadata: "METADATA",
} as const;
export type RuleOptionSummaryConfiguration =
  | (typeof RuleOptionSummaryConfiguration)[keyof typeof RuleOptionSummaryConfiguration]
  | (string & {});

export const ruleOptionSummaryConfigurationSchema: EnumSchema<RuleOptionSummaryConfiguration> =
  s.enumOf<RuleOptionSummaryConfiguration>(RuleOptionSummaryConfiguration);
