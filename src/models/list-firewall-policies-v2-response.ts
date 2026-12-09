import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  firewallPolicyV2MetadataSchema,
  type FirewallPolicyV2Metadata,
} from "./firewall-policy-v2-metadata.js";

export type ListFirewallPoliciesV2Response = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The metadata for the Next Generation policies. Depending on your setting for max results and
   * the number of firewall policies that you have, this might not be the full list.
   */
  firewallPoliciesV2: FirewallPolicyV2Metadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFirewallPoliciesV2ResponseSchema: Schema<ListFirewallPoliciesV2Response> =
  s.object<ListFirewallPoliciesV2Response>(
    {
      nextToken: s.optional(s.string()),
      firewallPoliciesV2: s.array(s.lazy(() => firewallPolicyV2MetadataSchema)),
      _keysMap: {
        nextToken: "NextToken",
        firewallPoliciesV2: "FirewallPoliciesV2",
      },
    },
    { additionalProperties: s.json() },
  );
