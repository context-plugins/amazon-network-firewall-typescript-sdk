import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListVpcEndpointAssociationsRequest = {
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
   * The Amazon Resource Name (ARN) of the firewall. If you don't specify this, Network Firewall
   * retrieves all VPC endpoint associations that you have defined.
   */
  firewallArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpcEndpointAssociationsRequestSchema: Schema<ListVpcEndpointAssociationsRequest> =
  s.object<ListVpcEndpointAssociationsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      firewallArn: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
        firewallArn: "FirewallArn",
      },
    },
    { additionalProperties: s.json() },
  );
