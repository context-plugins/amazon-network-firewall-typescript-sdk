import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOperationMetadataSchema, type FlowOperationMetadata } from "./flow-operation-metadata.js";

export type ListFlowOperationsResponse = {
  /**
   * Flow operations let you manage the flows tracked in the flow table, also known as the firewall
   * table. A flow is network traffic that is monitored by a firewall, either by stateful or
   * stateless rules. For traffic to be considered part of a flow, it must share Destination,
   * DestinationPort, Direction, Protocol, Source, and SourcePort.
   */
  flowOperations?: FlowOperationMetadata[];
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

export const listFlowOperationsResponseSchema: Schema<ListFlowOperationsResponse> =
  s.object<ListFlowOperationsResponse>(
    {
      flowOperations: s.optional(s.array(s.lazy(() => flowOperationMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        flowOperations: "FlowOperations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
