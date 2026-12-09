import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallPolicyV2Schema, type FirewallPolicyV2 } from "./firewall-policy-v2.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateFirewallPolicyV2Request = {
  /**
   * The descriptive name of the Next Generation policy. You can't change the name of a firewall
   * policy after you create it.
   */
  firewallPolicyV2Name: string;
  firewallPolicyV2: FirewallPolicyV2;
  /** A description of the firewall policy. */
  description?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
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

export const createFirewallPolicyV2RequestSchema: Schema<CreateFirewallPolicyV2Request> =
  s.object<CreateFirewallPolicyV2Request>(
    {
      firewallPolicyV2Name: s.string(),
      firewallPolicyV2: firewallPolicyV2Schema,
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      dryRun: s.optional(s.boolean()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      _keysMap: {
        firewallPolicyV2Name: "FirewallPolicyV2Name",
        firewallPolicyV2: "FirewallPolicyV2",
        description: "Description",
        tags: "Tags",
        dryRun: "DryRun",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
