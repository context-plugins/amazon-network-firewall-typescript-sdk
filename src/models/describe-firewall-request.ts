import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFirewallRequest = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFirewallRequestSchema: Schema<DescribeFirewallRequest> =
  s.object<DescribeFirewallRequest>(
    {
      firewallName: s.optional(s.string()),
      firewallArn: s.optional(s.string()),
      _keysMap: {
        firewallName: "FirewallName",
        firewallArn: "FirewallArn",
      },
    },
    { additionalProperties: s.json() },
  );
