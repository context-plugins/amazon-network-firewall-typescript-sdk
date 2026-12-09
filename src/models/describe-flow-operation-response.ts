import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOperationStatusSchema, type FlowOperationStatus } from "./flow-operation-status.js";
import { flowOperationTypeSchema, type FlowOperationType } from "./flow-operation-type.js";
import { flowOperationSchema, type FlowOperation } from "./flow-operation.js";

export type DescribeFlowOperationResponse = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * The name of the Availability Zone where the firewall is located. For example, us-east-2a.
   * Defines the scope a flow operation. You can use up to 20 filters to configure a single flow
   * operation.
   */
  availabilityZone?: string;
  /** The ID of the Availability Zone where the firewall is located. For example, use2-az1. */
  availabilityZoneId?: string;
  /** The Amazon Resource Name (ARN) of a VPC endpoint association. */
  vpcEndpointAssociationArn?: string;
  /** A unique identifier for the primary endpoint associated with a firewall. */
  vpcEndpointId?: string;
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId?: string;
  /** Defines the type of FlowOperation. */
  flowOperationType?: FlowOperationType;
  /**
   * Returns the status of the flow operation. This string is returned in the responses to start,
   * list, and describe commands. If the status is COMPLETED_WITH_ERRORS, results may be returned
   * with any number of Flows missing from the response. If the status is FAILED, Flows returned
   * will be empty.
   */
  flowOperationStatus?: FlowOperationStatus;
  /**
   * If the asynchronous operation fails, Network Firewall populates this with the reason for the
   * error or failure. Options include Flow operation error and Flow timeout.
   */
  statusMessage?: string;
  /** A timestamp indicating when the Suricata engine identified flows impacted by an operation. */
  flowRequestTimestamp?: Date;
  flowOperation?: FlowOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFlowOperationResponseSchema: Schema<DescribeFlowOperationResponse> =
  s.object<DescribeFlowOperationResponse>(
    {
      firewallArn: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      flowOperationId: s.optional(s.string()),
      flowOperationType: s.optional(s.lazy(() => flowOperationTypeSchema)),
      flowOperationStatus: s.optional(s.lazy(() => flowOperationStatusSchema)),
      statusMessage: s.optional(s.string()),
      flowRequestTimestamp: s.optional(s.dateTime()),
      flowOperation: s.optional(s.lazy(() => flowOperationSchema)),
      _keysMap: {
        firewallArn: "FirewallArn",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
        vpcEndpointId: "VpcEndpointId",
        flowOperationId: "FlowOperationId",
        flowOperationType: "FlowOperationType",
        flowOperationStatus: "FlowOperationStatus",
        statusMessage: "StatusMessage",
        flowRequestTimestamp: "FlowRequestTimestamp",
        flowOperation: "FlowOperation",
      },
    },
    { additionalProperties: s.json() },
  );
