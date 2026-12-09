import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallPolicyErrorSchema, type FirewallPolicyError } from "./firewall-policy-error.js";
import { firewallPolicyV2StatusSchema, type FirewallPolicyV2Status } from "./firewall-policy-v2-status.js";
import { tagSchema, type Tag } from "./tag.js";

export type FirewallPolicyV2Response = {
  /**
   * The descriptive name of the Next Generation policy. You can't change the name of a firewall
   * policy after you create it.
   */
  firewallPolicyV2Name: string;
  /** The Amazon Resource Name (ARN) of the Next Generation policy. */
  firewallPolicyV2Arn: string;
  /**
   * The unique identifier of the Next Generation policy. Network Firewall assigns this identifier
   * when you create the policy.
   */
  firewallPolicyV2Id: string;
  /** A description of the Next Generation policy. */
  description?: string;
  /**
   * The current status of the Next Generation policy. A policy must be in the ACTIVE state before
   * you can use it in a firewall.
   */
  firewallPolicyV2Status?: FirewallPolicyV2Status;
  /** Additional information about the current status of the Next Generation policy. */
  statusMessage?: string;
  /** The key-value tag pairs that are associated with the Next Generation policy. */
  tags?: Tag[];
  /**
   * The number of firewall engine rule capacity units that the policy's firewall section currently
   * consumes.
   */
  consumedFirewallRuleCapacity?: number;
  /**
   * The number of IPS engine rule capacity units that the policy's IPS section currently consumes.
   */
  consumedIpsRuleCapacity?: number;
  /**
   * The number of IPS domain list capacity units that the policy's IPS section currently consumes.
   */
  consumedIpsDomainCapacity?: number;
  /** The number of firewalls that are associated with the Next Generation policy. */
  numberOfAssociations?: number;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * Any configuration errors that apply to the Next Generation policy. Network Firewall detects
   * these errors asynchronously, after you create or update the policy, so an error can appear
   * after the request that caused it has already succeeded. Each entry describes the problem and
   * how to resolve it, and Network Firewall clears it automatically after you resolve the problem.
   */
  errors?: FirewallPolicyError[];
  /** The last time that the Next Generation policy was changed. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyV2ResponseSchema: Schema<FirewallPolicyV2Response> =
  s.object<FirewallPolicyV2Response>(
    {
      firewallPolicyV2Name: s.string(),
      firewallPolicyV2Arn: s.string(),
      firewallPolicyV2Id: s.string(),
      description: s.optional(s.string()),
      firewallPolicyV2Status: s.optional(s.lazy(() => firewallPolicyV2StatusSchema)),
      statusMessage: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      consumedFirewallRuleCapacity: s.optional(s.int()),
      consumedIpsRuleCapacity: s.optional(s.int()),
      consumedIpsDomainCapacity: s.optional(s.int()),
      numberOfAssociations: s.optional(s.int()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      errors: s.optional(s.array(s.lazy(() => firewallPolicyErrorSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        firewallPolicyV2Name: "FirewallPolicyV2Name",
        firewallPolicyV2Arn: "FirewallPolicyV2Arn",
        firewallPolicyV2Id: "FirewallPolicyV2Id",
        description: "Description",
        firewallPolicyV2Status: "FirewallPolicyV2Status",
        statusMessage: "StatusMessage",
        tags: "Tags",
        consumedFirewallRuleCapacity: "ConsumedFirewallRuleCapacity",
        consumedIpsRuleCapacity: "ConsumedIpsRuleCapacity",
        consumedIpsDomainCapacity: "ConsumedIpsDomainCapacity",
        numberOfAssociations: "NumberOfAssociations",
        encryptionConfiguration: "EncryptionConfiguration",
        errors: "Errors",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
