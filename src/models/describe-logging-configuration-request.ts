import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoggingConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoggingConfigurationRequestSchema: Schema<DescribeLoggingConfigurationRequest> =
  s.object<DescribeLoggingConfigurationRequest>(
    {
      firewallArn: s.optional(s.string()),
      firewallName: s.optional(s.string()),
      _keysMap: {
        firewallArn: "FirewallArn",
        firewallName: "FirewallName",
      },
    },
    { additionalProperties: s.json() },
  );
