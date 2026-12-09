import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleGroupMetadataSchema, type RuleGroupMetadata } from "./rule-group-metadata.js";

export type ListRuleGroupsResponse = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The rule group metadata objects that you've defined. Depending on your setting for max results
   * and the number of rule groups, this might not be the full list.
   */
  ruleGroups?: RuleGroupMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleGroupsResponseSchema: Schema<ListRuleGroupsResponse> = s.object<ListRuleGroupsResponse>(
  {
    nextToken: s.optional(s.string()),
    ruleGroups: s.optional(s.array(s.lazy(() => ruleGroupMetadataSchema))),
    _keysMap: {
      nextToken: "NextToken",
      ruleGroups: "RuleGroups",
    },
  },
  { additionalProperties: s.json() },
);
