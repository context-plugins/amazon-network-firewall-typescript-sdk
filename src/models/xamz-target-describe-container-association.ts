import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContainerAssociation = {
  NetworkFirewall20201112DescribeContainerAssociation:
    "NetworkFirewall_20201112.DescribeContainerAssociation",
} as const;
export type XAmzTargetDescribeContainerAssociation =
  | (typeof XAmzTargetDescribeContainerAssociation)[keyof typeof XAmzTargetDescribeContainerAssociation]
  | (string & {});

export const xAmzTargetDescribeContainerAssociationSchema: EnumSchema<XAmzTargetDescribeContainerAssociation> =
  s.enumOf<XAmzTargetDescribeContainerAssociation>(XAmzTargetDescribeContainerAssociation);
