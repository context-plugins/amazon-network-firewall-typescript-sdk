import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContainerAssociations = {
  NetworkFirewall20201112ListContainerAssociations: "NetworkFirewall_20201112.ListContainerAssociations",
} as const;
export type XAmzTargetListContainerAssociations =
  | (typeof XAmzTargetListContainerAssociations)[keyof typeof XAmzTargetListContainerAssociations]
  | (string & {});

export const xAmzTargetListContainerAssociationsSchema: EnumSchema<XAmzTargetListContainerAssociations> =
  s.enumOf<XAmzTargetListContainerAssociations>(XAmzTargetListContainerAssociations);
