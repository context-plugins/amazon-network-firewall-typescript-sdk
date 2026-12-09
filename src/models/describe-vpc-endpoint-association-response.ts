import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcEndpointAssociationStatusSchema,
  type VpcEndpointAssociationStatus,
} from "./vpc-endpoint-association-status.js";
import { vpcEndpointAssociationSchema, type VpcEndpointAssociation } from "./vpc-endpoint-association.js";

export type DescribeVpcEndpointAssociationResponse = {
  vpcEndpointAssociation?: VpcEndpointAssociation;
  vpcEndpointAssociationStatus?: VpcEndpointAssociationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointAssociationResponseSchema: Schema<DescribeVpcEndpointAssociationResponse> =
  s.object<DescribeVpcEndpointAssociationResponse>(
    {
      vpcEndpointAssociation: s.optional(s.lazy(() => vpcEndpointAssociationSchema)),
      vpcEndpointAssociationStatus: s.optional(s.lazy(() => vpcEndpointAssociationStatusSchema)),
      _keysMap: {
        vpcEndpointAssociation: "VpcEndpointAssociation",
        vpcEndpointAssociationStatus: "VpcEndpointAssociationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
