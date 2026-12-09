import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowOperationTypeListFlowOperationsRequestSchema,
  type FlowOperationTypeListFlowOperationsRequest,
} from "./flow-operation-type-list-flow-operations-request.js";

export type ListFlowOperationsRequest = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn: string;
  /**
   * The name of the Availability Zone where the firewall is located. For example, us-east-2a.
   * Defines the scope a flow operation. You can use up to 20 filters to configure a single flow
   * operation.
   */
  availabilityZone?: string;
  /**
   * The ID of the Availability Zone where the firewall is located. For example, use2-az1.
   * Availability Zone IDs are the same in every Amazon Web Services account, so use this parameter
   * when you coordinate resources across accounts. Specify either AvailabilityZone or
   * AvailabilityZoneId, not both. If you specify both, the request fails.
   */
  availabilityZoneId?: string;
  /** The Amazon Resource Name (ARN) of a VPC endpoint association. */
  vpcEndpointAssociationArn?: string;
  /** A unique identifier for the primary endpoint associated with a firewall. */
  vpcEndpointId?: string;
  /** An optional string that defines whether any or all operation types are returned. */
  flowOperationType?: FlowOperationTypeListFlowOperationsRequest;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowOperationsRequestSchema: Schema<ListFlowOperationsRequest> =
  s.object<ListFlowOperationsRequest>(
    {
      firewallArn: s.string(),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      flowOperationType: s.optional(s.lazy(() => flowOperationTypeListFlowOperationsRequestSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        firewallArn: "FirewallArn",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
        vpcEndpointId: "VpcEndpointId",
        flowOperationType: "FlowOperationType",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
