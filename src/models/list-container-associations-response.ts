import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerAssociationSummarySchema,
  type ContainerAssociationSummary,
} from "./container-association-summary.js";

export type ListContainerAssociationsResponse = {
  /** The container association metadata objects for the account and Region. */
  containerAssociations?: ContainerAssociationSummary[];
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

export const listContainerAssociationsResponseSchema: Schema<ListContainerAssociationsResponse> =
  s.object<ListContainerAssociationsResponse>(
    {
      containerAssociations: s.optional(s.array(s.lazy(() => containerAssociationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerAssociations: "ContainerAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
