import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallMetadataSchema, type FirewallMetadata } from "./firewall-metadata.js";

export type ListFirewallsResponse = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The firewall metadata objects for the VPCs that you specified. Depending on your setting for
   * max results and the number of firewalls you have, a single call might not be the full list.
   */
  firewalls?: FirewallMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFirewallsResponseSchema: Schema<ListFirewallsResponse> = s.object<ListFirewallsResponse>(
  {
    nextToken: s.optional(s.string()),
    firewalls: s.optional(s.array(s.lazy(() => firewallMetadataSchema))),
    _keysMap: {
      nextToken: "NextToken",
      firewalls: "Firewalls",
    },
  },
  { additionalProperties: s.json() },
);
