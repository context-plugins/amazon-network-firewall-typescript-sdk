import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyRuleGroupMetadataSchema, type ProxyRuleGroupMetadata } from "./proxy-rule-group-metadata.js";

export type ListProxyRuleGroupsResponse = {
  /**
   * The metadata for the proxy rule groups. Depending on your setting for max results and the
   * number of proxy rule groups that you have, this might not be the full list.
   */
  proxyRuleGroups?: ProxyRuleGroupMetadata[];
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProxyRuleGroupsResponseSchema: Schema<ListProxyRuleGroupsResponse> =
  s.object<ListProxyRuleGroupsResponse>(
    {
      proxyRuleGroups: s.optional(s.array(s.lazy(() => proxyRuleGroupMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        proxyRuleGroups: "ProxyRuleGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
