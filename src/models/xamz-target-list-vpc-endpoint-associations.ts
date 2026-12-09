import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVpcEndpointAssociations = {
  NetworkFirewall20201112ListVpcEndpointAssociations: "NetworkFirewall_20201112.ListVpcEndpointAssociations",
} as const;
export type XAmzTargetListVpcEndpointAssociations =
  | (typeof XAmzTargetListVpcEndpointAssociations)[keyof typeof XAmzTargetListVpcEndpointAssociations]
  | (string & {});

export const xAmzTargetListVpcEndpointAssociationsSchema: EnumSchema<XAmzTargetListVpcEndpointAssociations> =
  s.enumOf<XAmzTargetListVpcEndpointAssociations>(XAmzTargetListVpcEndpointAssociations);
