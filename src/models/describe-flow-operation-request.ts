import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFlowOperationRequest = {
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
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowOperationRequestSchema: Schema<DescribeFlowOperationRequest> =
  s.object<DescribeFlowOperationRequest>(
    {
      firewallArn: s.string(),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      flowOperationId: s.string(),
      _keysMap: {
        firewallArn: "FirewallArn",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
        vpcEndpointId: "VpcEndpointId",
        flowOperationId: "FlowOperationId",
      },
    },
    { additionalProperties: s.json() },
  );
