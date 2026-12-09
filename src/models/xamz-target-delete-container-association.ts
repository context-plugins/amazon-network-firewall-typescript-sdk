import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContainerAssociation = {
  NetworkFirewall20201112DeleteContainerAssociation: "NetworkFirewall_20201112.DeleteContainerAssociation",
} as const;
export type XAmzTargetDeleteContainerAssociation =
  | (typeof XAmzTargetDeleteContainerAssociation)[keyof typeof XAmzTargetDeleteContainerAssociation]
  | (string & {});

export const xAmzTargetDeleteContainerAssociationSchema: EnumSchema<XAmzTargetDeleteContainerAssociation> =
  s.enumOf<XAmzTargetDeleteContainerAssociation>(XAmzTargetDeleteContainerAssociation);
