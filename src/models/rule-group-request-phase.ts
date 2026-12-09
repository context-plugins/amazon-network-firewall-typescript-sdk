import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Evaluation points in the traffic flow where rules are applied. There are three phases in a
 * traffic where the rule match is applied.
 */
export const RuleGroupRequestPhase = {
  PreDns: "PRE_DNS",
  PreReq: "PRE_REQ",
  PostRes: "POST_RES",
} as const;
export type RuleGroupRequestPhase =
  | (typeof RuleGroupRequestPhase)[keyof typeof RuleGroupRequestPhase]
  | (string & {});

export const ruleGroupRequestPhaseSchema: EnumSchema<RuleGroupRequestPhase> =
  s.enumOf<RuleGroupRequestPhase>(RuleGroupRequestPhase);
