import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallPolicyMetadataSchema, type FirewallPolicyMetadata } from "./firewall-policy-metadata.js";

export type ListFirewallPoliciesResponse = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The metadata for the firewall policies. Depending on your setting for max results and the
   * number of firewall policies that you have, this might not be the full list.
   */
  firewallPolicies?: FirewallPolicyMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFirewallPoliciesResponseSchema: Schema<ListFirewallPoliciesResponse> =
  s.object<ListFirewallPoliciesResponse>(
    {
      nextToken: s.optional(s.string()),
      firewallPolicies: s.optional(s.array(s.lazy(() => firewallPolicyMetadataSchema))),
      _keysMap: {
        nextToken: "NextToken",
        firewallPolicies: "FirewallPolicies",
      },
    },
    { additionalProperties: s.json() },
  );
