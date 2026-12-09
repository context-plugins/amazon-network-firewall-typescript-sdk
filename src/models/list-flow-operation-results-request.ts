import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFlowOperationResultsRequest = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn: string;
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId: string;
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
  /** A unique identifier for the primary endpoint associated with a firewall. */
  vpcEndpointId?: string;
  /** The Amazon Resource Name (ARN) of a VPC endpoint association. */
  vpcEndpointAssociationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowOperationResultsRequestSchema: Schema<ListFlowOperationResultsRequest> =
  s.object<ListFlowOperationResultsRequest>(
    {
      firewallArn: s.string(),
      flowOperationId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
        flowOperationId: "FlowOperationId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointId: "VpcEndpointId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
      },
    },
    { additionalProperties: s.json() },
  );
