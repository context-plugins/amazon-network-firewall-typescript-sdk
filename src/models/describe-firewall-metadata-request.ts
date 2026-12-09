import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFirewallMetadataRequest = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallMetadataRequestSchema: Schema<DescribeFirewallMetadataRequest> =
  s.object<DescribeFirewallMetadataRequest>(
    {
      firewallArn: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
      },
    },
    { additionalProperties: s.json() },
  );
