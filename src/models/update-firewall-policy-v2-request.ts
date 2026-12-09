import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallPolicyV2Schema, type FirewallPolicyV2 } from "./firewall-policy-v2.js";

export type UpdateFirewallPolicyV2Request = {
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the firewall policy. The token marks the state of the policy resource at the time of the
   * request. To make changes to the policy, you provide the token in your request. Network Firewall
   * uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has
   * changed, the operation fails with an InvalidTokenException. If this happens, retrieve the
   * firewall policy again to get a current copy of it with current token. Reapply your changes as
   * needed, then try the operation again
   */
  updateToken: string;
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
  firewallPolicyV2: FirewallPolicyV2;
  /** A description of the firewall policy. */
  description?: string;
  /**
   * Indicates whether you want Network Firewall to just check the validity of the request, rather
   * than run the request. If set to TRUE, Network Firewall checks whether the request can run
   * successfully, but doesn't actually make the requested changes. The call returns the value that
   * the request would return if you ran it with dry run set to FALSE, but doesn't make additions or
   * changes to your resources. This option allows you to make sure that you have the required
   * permissions to run the request and that your request parameters are valid. If set to FALSE,
   * Network Firewall makes the requested change
   */
  dryRun?: boolean;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFirewallPolicyV2RequestSchema: Schema<UpdateFirewallPolicyV2Request> =
  s.object<UpdateFirewallPolicyV2Request>(
    {
      updateToken: s.string(),
      firewallPolicyV2Arn: s.optional(s.string()),
      firewallPolicyV2Name: s.optional(s.string()),
      firewallPolicyV2: firewallPolicyV2Schema,
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      _keysMap: {
        updateToken: "UpdateToken",
        firewallPolicyV2Arn: "FirewallPolicyV2Arn",
        firewallPolicyV2Name: "FirewallPolicyV2Name",
        firewallPolicyV2: "FirewallPolicyV2",
        description: "Description",
        dryRun: "DryRun",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
