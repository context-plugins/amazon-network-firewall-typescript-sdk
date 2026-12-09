import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowFilterSchema, type FlowFilter } from "./flow-filter.js";

export type StartFlowCaptureRequest = {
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
   * The reqested FlowOperation ignores flows with an age (in seconds) lower than
   * MinimumFlowAgeInSeconds. You provide this for start commands. We recommend setting this value
   * to at least 1 minute (60 seconds) to reduce chance of capturing flows that are not yet
   * established.
   */
  minimumFlowAgeInSeconds?: number;
  /**
   * Defines the scope a flow operation. You can use up to 20 filters to configure a single flow
   * operation.
   */
  flowFilters: FlowFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowCaptureRequestSchema: Schema<StartFlowCaptureRequest> =
  s.object<StartFlowCaptureRequest>(
    {
      firewallArn: s.string(),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      vpcEndpointAssociationArn: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      minimumFlowAgeInSeconds: s.optional(s.int()),
      flowFilters: s.array(s.lazy(() => flowFilterSchema)),
      _keysMap: {
        firewallArn: "FirewallArn",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
        vpcEndpointId: "VpcEndpointId",
        minimumFlowAgeInSeconds: "MinimumFlowAgeInSeconds",
        flowFilters: "FlowFilters",
      },
    },
    { additionalProperties: s.json() },
  );
