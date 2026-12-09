import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutResourcePolicy = {
  NetworkFirewall20201112PutResourcePolicy: "NetworkFirewall_20201112.PutResourcePolicy",
} as const;
export type XAmzTargetPutResourcePolicy =
  | (typeof XAmzTargetPutResourcePolicy)[keyof typeof XAmzTargetPutResourcePolicy]
  | (string & {});

export const xAmzTargetPutResourcePolicySchema: EnumSchema<XAmzTargetPutResourcePolicy> =
  s.enumOf<XAmzTargetPutResourcePolicy>(XAmzTargetPutResourcePolicy);
