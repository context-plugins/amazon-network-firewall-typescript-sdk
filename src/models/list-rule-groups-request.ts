import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedTypeSchema, type ManagedType } from "./managed-type.js";
import { scopeSchema, type Scope } from "./scope.js";
import { subscriptionStatusSchema, type SubscriptionStatus } from "./subscription-status.js";
import {
  typeListRuleGroupsRequestSchema,
  type TypeListRuleGroupsRequest,
} from "./type-list-rule-groups-request.js";

export type ListRuleGroupsRequest = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The maximum number of objects that you want Network Firewall to return for this request. If
   * more objects are available, in the response, Network Firewall provides a NextToken value that
   * you can use in a subsequent call to get the next batch of objects.
   */
  maxResults?: number;
  /**
   * The scope of the request. The default setting of ACCOUNT or a setting of NULL returns all of
   * the rule groups in your account. A setting of MANAGED returns all available managed rule
   * groups.
   */
  scope?: Scope;
  /** Indicates the general category of the Amazon Web Services managed rule group. */
  managedType?: ManagedType;
  /**
   * Filters the results to show only rule groups with the specified subscription status. Use this
   * to find subscribed or unsubscribed rule groups.
   */
  subscriptionStatus?: SubscriptionStatus;
  /**
   * Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it
   * contains stateless rules. If it is stateful, it contains stateful rules.
   */
  type?: TypeListRuleGroupsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleGroupsRequestSchema: Schema<ListRuleGroupsRequest> = s.object<ListRuleGroupsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    scope: s.optional(s.lazy(() => scopeSchema)),
    managedType: s.optional(s.lazy(() => managedTypeSchema)),
    subscriptionStatus: s.optional(s.lazy(() => subscriptionStatusSchema)),
    type: s.optional(s.lazy(() => typeListRuleGroupsRequestSchema)),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      scope: "Scope",
      managedType: "ManagedType",
      subscriptionStatus: "SubscriptionStatus",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
