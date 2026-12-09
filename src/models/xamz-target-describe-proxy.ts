import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeProxy = {
  NetworkFirewall20201112DescribeProxy: "NetworkFirewall_20201112.DescribeProxy",
} as const;
export type XAmzTargetDescribeProxy =
  | (typeof XAmzTargetDescribeProxy)[keyof typeof XAmzTargetDescribeProxy]
  | (string & {});

export const xAmzTargetDescribeProxySchema: EnumSchema<XAmzTargetDescribeProxy> =
  s.enumOf<XAmzTargetDescribeProxy>(XAmzTargetDescribeProxy);
