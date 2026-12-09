import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallPolicyErrorSchema, type FirewallPolicyError } from "./firewall-policy-error.js";
import { firewallPolicyStatusSchema, type FirewallPolicyStatus } from "./firewall-policy-status.js";
import { tagSchema, type Tag } from "./tag.js";

export type FirewallPolicyResponse = {
  /**
   * The descriptive name of the firewall policy. You can't change the name of a firewall policy
   * after you create it.
   */
  firewallPolicyName: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall policy. If this response is for a create request
   * that had DryRun set to TRUE, then this ARN is a placeholder that isn't attached to a valid
   * resource.
   */
  firewallPolicyArn: string;
  /** The unique identifier for the firewall policy. */
  firewallPolicyId: string;
  /** A description of the firewall policy. */
  description?: string;
  /**
   * The current status of the firewall policy. You can retrieve this for a firewall policy by
   * calling DescribeFirewallPolicy and providing the firewall policy's name or ARN.
   */
  firewallPolicyStatus?: FirewallPolicyStatus;
  /**
   * Additional detail about the firewall policy's current status, when applicable. For example,
   * while an Amazon Route 53 Resolver DNS Firewall rule group change is in progress, the status is
   * UPDATING and this message is "A DNS Firewall rule group change is in progress."
   */
  statusMessage?: string;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** The number of capacity units currently consumed by the policy's stateless rules. */
  consumedStatelessRuleCapacity?: number;
  /** The number of capacity units currently consumed by the policy's stateful rules. */
  consumedStatefulRuleCapacity?: number;
  /**
   * The total number of domain name specifications across all domain list rule groups in the
   * firewall policy that use the stateful-domain-rulegroup resource type.
   */
  consumedStatefulDomainCapacity?: number;
  /** The number of firewalls that are associated with this firewall policy. */
  numberOfAssociations?: number;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * Any configuration errors that apply to the firewall policy. Network Firewall detects these
   * errors asynchronously, after you create or update the policy, so an error can appear after the
   * request that caused it has already succeeded. Each entry describes the problem and how to
   * resolve it, and Network Firewall clears it automatically after you resolve the problem.
   */
  errors?: FirewallPolicyError[];
  /** The last time that the firewall policy was changed. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyResponseSchema: Schema<FirewallPolicyResponse> = s.object<FirewallPolicyResponse>(
  {
    firewallPolicyName: s.string(),
    firewallPolicyArn: s.string(),
    firewallPolicyId: s.string(),
    description: s.optional(s.string()),
    firewallPolicyStatus: s.optional(s.lazy(() => firewallPolicyStatusSchema)),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    consumedStatelessRuleCapacity: s.optional(s.int()),
    consumedStatefulRuleCapacity: s.optional(s.int()),
    consumedStatefulDomainCapacity: s.optional(s.int()),
    numberOfAssociations: s.optional(s.int()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    errors: s.optional(s.array(s.lazy(() => firewallPolicyErrorSchema))),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      firewallPolicyName: "FirewallPolicyName",
      firewallPolicyArn: "FirewallPolicyArn",
      firewallPolicyId: "FirewallPolicyId",
      description: "Description",
      firewallPolicyStatus: "FirewallPolicyStatus",
      statusMessage: "StatusMessage",
      tags: "Tags",
      consumedStatelessRuleCapacity: "ConsumedStatelessRuleCapacity",
      consumedStatefulRuleCapacity: "ConsumedStatefulRuleCapacity",
      consumedStatefulDomainCapacity: "ConsumedStatefulDomainCapacity",
      numberOfAssociations: "NumberOfAssociations",
      encryptionConfiguration: "EncryptionConfiguration",
      errors: "Errors",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
