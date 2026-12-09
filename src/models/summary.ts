import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSummarySchema, type RuleSummary } from "./rule-summary.js";

export type Summary = {
  /**
   * An array of RuleSummary objects containing individual rule details that had been configured by
   * the rulegroup's SummaryConfiguration.
   */
  ruleSummaries?: RuleSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summarySchema: Schema<Summary> = s.object<Summary>(
  {
    ruleSummaries: s.optional(s.array(s.lazy(() => ruleSummarySchema))),
    _keysMap: {
      ruleSummaries: "RuleSummaries",
    },
  },
  { additionalProperties: s.json() },
);
