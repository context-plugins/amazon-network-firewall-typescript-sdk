import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcEndpointAssociationMetadataSchema,
  type VpcEndpointAssociationMetadata,
} from "./vpc-endpoint-association-metadata.js";

export type ListVpcEndpointAssociationsResponse = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The VPC endpoint assocation metadata objects for the firewall that you specified. If you didn't
   * specify a firewall, this is all VPC endpoint associations that you have defined. Depending on
   * your setting for max results and the number of firewalls you have, a single call might not be
   * the full list.
   */
  vpcEndpointAssociations?: VpcEndpointAssociationMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpcEndpointAssociationsResponseSchema: Schema<ListVpcEndpointAssociationsResponse> =
  s.object<ListVpcEndpointAssociationsResponse>(
    {
      nextToken: s.optional(s.string()),
      vpcEndpointAssociations: s.optional(s.array(s.lazy(() => vpcEndpointAssociationMetadataSchema))),
      _keysMap: {
        nextToken: "NextToken",
        vpcEndpointAssociations: "VpcEndpointAssociations",
      },
    },
    { additionalProperties: s.json() },
  );
