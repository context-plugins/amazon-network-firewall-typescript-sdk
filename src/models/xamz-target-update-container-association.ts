import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerAssociation = {
  NetworkFirewall20201112UpdateContainerAssociation: "NetworkFirewall_20201112.UpdateContainerAssociation",
} as const;
export type XAmzTargetUpdateContainerAssociation =
  | (typeof XAmzTargetUpdateContainerAssociation)[keyof typeof XAmzTargetUpdateContainerAssociation]
  | (string & {});

export const xAmzTargetUpdateContainerAssociationSchema: EnumSchema<XAmzTargetUpdateContainerAssociation> =
  s.enumOf<XAmzTargetUpdateContainerAssociation>(XAmzTargetUpdateContainerAssociation);
