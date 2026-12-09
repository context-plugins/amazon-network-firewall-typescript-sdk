import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Detailed information about the current status of a rule group. */
export const RuleGroupStatus = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Updating: "UPDATING",
} as const;
export type RuleGroupStatus = (typeof RuleGroupStatus)[keyof typeof RuleGroupStatus] | (string & {});

export const ruleGroupStatusSchema: EnumSchema<RuleGroupStatus> = s.enumOf<RuleGroupStatus>(RuleGroupStatus);
