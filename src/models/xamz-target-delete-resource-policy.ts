import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourcePolicy = {
  NetworkFirewall20201112DeleteResourcePolicy: "NetworkFirewall_20201112.DeleteResourcePolicy",
} as const;
export type XAmzTargetDeleteResourcePolicy =
  | (typeof XAmzTargetDeleteResourcePolicy)[keyof typeof XAmzTargetDeleteResourcePolicy]
  | (string & {});

export const xAmzTargetDeleteResourcePolicySchema: EnumSchema<XAmzTargetDeleteResourcePolicy> =
  s.enumOf<XAmzTargetDeleteResourcePolicy>(XAmzTargetDeleteResourcePolicy);
