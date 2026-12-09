import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeVpcEndpointAssociation = {
  NetworkFirewall20201112DescribeVpcEndpointAssociation:
    "NetworkFirewall_20201112.DescribeVpcEndpointAssociation",
} as const;
export type XAmzTargetDescribeVpcEndpointAssociation =
  | (typeof XAmzTargetDescribeVpcEndpointAssociation)[keyof typeof XAmzTargetDescribeVpcEndpointAssociation]
  | (string & {});

export const xAmzTargetDescribeVpcEndpointAssociationSchema: EnumSchema<XAmzTargetDescribeVpcEndpointAssociation> =
  s.enumOf<XAmzTargetDescribeVpcEndpointAssociation>(XAmzTargetDescribeVpcEndpointAssociation);
