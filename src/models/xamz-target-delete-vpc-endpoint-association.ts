import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVpcEndpointAssociation = {
  NetworkFirewall20201112DeleteVpcEndpointAssociation:
    "NetworkFirewall_20201112.DeleteVpcEndpointAssociation",
} as const;
export type XAmzTargetDeleteVpcEndpointAssociation =
  | (typeof XAmzTargetDeleteVpcEndpointAssociation)[keyof typeof XAmzTargetDeleteVpcEndpointAssociation]
  | (string & {});

export const xAmzTargetDeleteVpcEndpointAssociationSchema: EnumSchema<XAmzTargetDeleteVpcEndpointAssociation> =
  s.enumOf<XAmzTargetDeleteVpcEndpointAssociation>(XAmzTargetDeleteVpcEndpointAssociation);
