import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFirewall = {
  NetworkFirewall20201112DescribeFirewall: "NetworkFirewall_20201112.DescribeFirewall",
} as const;
export type XAmzTargetDescribeFirewall =
  | (typeof XAmzTargetDescribeFirewall)[keyof typeof XAmzTargetDescribeFirewall]
  | (string & {});

export const xAmzTargetDescribeFirewallSchema: EnumSchema<XAmzTargetDescribeFirewall> =
  s.enumOf<XAmzTargetDescribeFirewall>(XAmzTargetDescribeFirewall);
