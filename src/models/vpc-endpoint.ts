import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";

export type VpcEndpoint = {
  /**
   * The unique identifier of the VPC where Network Firewall creates the proxy mode firewall
   * endpoint.
   */
  vpcId: string;
  /**
   * The subnets in which Network Firewall creates the firewall endpoint for a proxy mode firewall.
   * Each subnet must belong to a different Availability Zone in the VPC.
   */
  subnetMappings: SubnetMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointSchema: Schema<VpcEndpoint> = s.object<VpcEndpoint>(
  {
    vpcId: s.string(),
    subnetMappings: s.array(s.lazy(() => subnetMappingSchema)),
    _keysMap: {
      vpcId: "VpcId",
      subnetMappings: "SubnetMappings",
    },
  },
  { additionalProperties: s.json() },
);
