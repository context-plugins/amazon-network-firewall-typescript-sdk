import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFirewallMetadata = {
  NetworkFirewall20201112DescribeFirewallMetadata: "NetworkFirewall_20201112.DescribeFirewallMetadata",
} as const;
export type XAmzTargetDescribeFirewallMetadata =
  | (typeof XAmzTargetDescribeFirewallMetadata)[keyof typeof XAmzTargetDescribeFirewallMetadata]
  | (string & {});

export const xAmzTargetDescribeFirewallMetadataSchema: EnumSchema<XAmzTargetDescribeFirewallMetadata> =
  s.enumOf<XAmzTargetDescribeFirewallMetadata>(XAmzTargetDescribeFirewallMetadata);
