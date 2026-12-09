import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOperationStatusSchema, type FlowOperationStatus } from "./flow-operation-status.js";
import { flowSchema, type Flow } from "./flow.js";

export type ListFlowOperationResultsResponse = {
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
  vpcEndpointAssociationArn?: string;
  vpcEndpointId?: string;
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId?: string;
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
  /**
   * Any number of arrays, where each array is a single flow identified in the scope of the
   * operation. If multiple flows were in the scope of the operation, multiple Flows arrays are
   * returned.
   */
  flows?: Flow[];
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

export const listFlowOperationResultsResponseSchema: Schema<ListFlowOperationResultsResponse> =
  s.object<ListFlowOperationResultsResponse>(
    {
      firewallArn: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      flowOperationId: s.optional(s.string()),
      flowOperationStatus: s.optional(s.lazy(() => flowOperationStatusSchema)),
      statusMessage: s.optional(s.string()),
      flowRequestTimestamp: s.optional(s.dateTime()),
      flows: s.optional(s.array(s.lazy(() => flowSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
        vpcEndpointId: "VpcEndpointId",
        flowOperationId: "FlowOperationId",
        flowOperationStatus: "FlowOperationStatus",
        statusMessage: "StatusMessage",
        flowRequestTimestamp: "FlowRequestTimestamp",
        flows: "Flows",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
