import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateSubnets = {
  NetworkFirewall20201112AssociateSubnets: "NetworkFirewall_20201112.AssociateSubnets",
} as const;
export type XAmzTargetAssociateSubnets =
  | (typeof XAmzTargetAssociateSubnets)[keyof typeof XAmzTargetAssociateSubnets]
  | (string & {});

export const xAmzTargetAssociateSubnetsSchema: EnumSchema<XAmzTargetAssociateSubnets> =
  s.enumOf<XAmzTargetAssociateSubnets>(XAmzTargetAssociateSubnets);
