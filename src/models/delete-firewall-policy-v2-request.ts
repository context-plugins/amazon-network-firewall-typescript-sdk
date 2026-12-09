import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFirewallPolicyV2Request = {
  /**
   * The Amazon Resource Name (ARN) of the Next Generation policy. You must specify the ARN or the
   * name, and you can specify both.
   */
  firewallPolicyV2Arn?: string;
  /**
   * The descriptive name of the Next Generation policy. You can't change the name of a firewall
   * policy after you create it. You must specify the ARN or the name, and you can specify both.
   */
  firewallPolicyV2Name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFirewallPolicyV2RequestSchema: Schema<DeleteFirewallPolicyV2Request> =
  s.object<DeleteFirewallPolicyV2Request>(
    {
      firewallPolicyV2Arn: s.optional(s.string()),
      firewallPolicyV2Name: s.optional(s.string()),
      _keysMap: {
        firewallPolicyV2Arn: "FirewallPolicyV2Arn",
        firewallPolicyV2Name: "FirewallPolicyV2Name",
      },
    },
    { additionalProperties: s.json() },
  );
