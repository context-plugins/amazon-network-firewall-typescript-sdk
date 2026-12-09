import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeResourcePolicy = {
  NetworkFirewall20201112DescribeResourcePolicy: "NetworkFirewall_20201112.DescribeResourcePolicy",
} as const;
export type XAmzTargetDescribeResourcePolicy =
  | (typeof XAmzTargetDescribeResourcePolicy)[keyof typeof XAmzTargetDescribeResourcePolicy]
  | (string & {});

export const xAmzTargetDescribeResourcePolicySchema: EnumSchema<XAmzTargetDescribeResourcePolicy> =
  s.enumOf<XAmzTargetDescribeResourcePolicy>(XAmzTargetDescribeResourcePolicy);
