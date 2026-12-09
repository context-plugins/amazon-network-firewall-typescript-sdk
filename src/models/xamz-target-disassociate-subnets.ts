import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateSubnets = {
  NetworkFirewall20201112DisassociateSubnets: "NetworkFirewall_20201112.DisassociateSubnets",
} as const;
export type XAmzTargetDisassociateSubnets =
  | (typeof XAmzTargetDisassociateSubnets)[keyof typeof XAmzTargetDisassociateSubnets]
  | (string & {});

export const xAmzTargetDisassociateSubnetsSchema: EnumSchema<XAmzTargetDisassociateSubnets> =
  s.enumOf<XAmzTargetDisassociateSubnets>(XAmzTargetDisassociateSubnets);
