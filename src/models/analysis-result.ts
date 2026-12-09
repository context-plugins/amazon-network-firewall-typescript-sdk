import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identifiedTypeSchema, type IdentifiedType } from "./identified-type.js";

export type AnalysisResult = {
  /** The priority number of the stateless rules identified in the analysis. */
  identifiedRuleIds?: string[];
  /**
   * The types of rule configurations that Network Firewall analyzes your rule groups for. Network
   * Firewall analyzes stateless rule groups for the following types of rule configurations:
   * STATELESS_RULE_FORWARDING_ASYMMETRICALLY Cause: One or more stateless rules with the action
   * pass or forward are forwarding traffic asymmetrically. Specifically, the rule's set of source
   * IP addresses or their associated port numbers, don't match the set of destination IP addresses
   * or their associated port numbers. To mitigate: Make sure that there's an existing return path.
   * For example, if the rule allows traffic fr
   */
  identifiedType?: IdentifiedType;
  /** Provides analysis details for the identified rule. */
  analysisDetail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisResultSchema: Schema<AnalysisResult> = s.object<AnalysisResult>(
  {
    identifiedRuleIds: s.optional(s.array(s.string())),
    identifiedType: s.optional(s.lazy(() => identifiedTypeSchema)),
    analysisDetail: s.optional(s.string()),
    _keysMap: {
      identifiedRuleIds: "IdentifiedRuleIds",
      identifiedType: "IdentifiedType",
      analysisDetail: "AnalysisDetail",
    },
  },
  { additionalProperties: s.json() },
);
