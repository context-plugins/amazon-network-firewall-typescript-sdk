import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeVpcEndpointAssociationRequest = {
  /** The Amazon Resource Name (ARN) of a VPC endpoint association. */
  vpcEndpointAssociationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointAssociationRequestSchema: Schema<DescribeVpcEndpointAssociationRequest> =
  s.object<DescribeVpcEndpointAssociationRequest>(
    {
      vpcEndpointAssociationArn: s.string(),
      _keysMap: {
        vpcEndpointAssociationArn: "VpcEndpointAssociationArn",
      },
    },
    { additionalProperties: s.json() },
  );
