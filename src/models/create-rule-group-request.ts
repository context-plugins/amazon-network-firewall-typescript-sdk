import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallRuleGroupSchema, type FirewallRuleGroup } from "./firewall-rule-group.js";
import { ipsRuleGroupSchema, type IpsRuleGroup } from "./ips-rule-group.js";
import { ruleGroupSchema, type RuleGroup } from "./rule-group.js";
import { sourceMetadataSchema, type SourceMetadata } from "./source-metadata.js";
import { summaryConfigurationSchema, type SummaryConfiguration } from "./summary-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeStatelessSchema, type TypeStateless } from "./type-stateless.js";

export type CreateRuleGroupRequest = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it.
   */
  ruleGroupName: string;
  ruleGroup?: RuleGroup;
  firewallRuleGroup?: FirewallRuleGroup;
  ipsRuleGroup?: IpsRuleGroup;
  /**
   * A string containing stateful rule group rules specifications in Suricata flat format, with one
   * rule per line. Use this to import your existing Suricata compatible rule groups. You must
   * provide either this rules setting or a populated RuleGroup setting, but not both. You can
   * provide your rule group specification in Suricata flat format through this setting when you
   * create or update your rule group. The call response returns a RuleGroup object that Network
   * Firewall has populated from your string.
   */
  rules?: string;
  /**
   * Indicates the type of the rule group. Valid values are: STATELESS - Stateless rules, for use in
   * a Classic Network Firewall policy. STATEFUL - Stateful rules, for use in a Classic Network
   * Firewall policy. FIREWALL - Firewall engine rules, for use in a Next Generation policy. IPS -
   * IPS engine rules, for use in a Next Generation policy.
   */
  type: TypeStateless;
  /** A description of the rule group. */
  description?: string;
  /**
   * The maximum operating resources that this rule group can use. Rule group capacity is fixed at
   * creation. When you update a rule group, you are limited to this capacity. When you reference a
   * rule group from a firewall policy, Network Firewall reserves this capacity for the rule group.
   * You can retrieve the capacity that would be required for a rule group before you create the
   * rule group by calling CreateRuleGroup with DryRun set to TRUE. You can't change or exceed this
   * capacity when you update the rule group, so leave room for your rule group to grow. Capacity
   * for a stateless rule group For a sta
   */
  capacity: number;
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
  sourceMetadata?: SourceMetadata;
  /**
   * Indicates whether you want Network Firewall to analyze the stateless rules in the rule group
   * for rule behavior such as asymmetric routing. If set to TRUE, Network Firewall runs the
   * analysis and then creates the rule group for you. To run the stateless rule group analyzer
   * without creating the rule group, set DryRun to TRUE.
   */
  analyzeRuleGroup?: boolean;
  summaryConfiguration?: SummaryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleGroupRequestSchema: Schema<CreateRuleGroupRequest> = s.object<CreateRuleGroupRequest>(
  {
    ruleGroupName: s.string(),
    ruleGroup: s.optional(s.lazy(() => ruleGroupSchema)),
    firewallRuleGroup: s.optional(s.lazy(() => firewallRuleGroupSchema)),
    ipsRuleGroup: s.optional(s.lazy(() => ipsRuleGroupSchema)),
    rules: s.optional(s.string()),
    type: typeStatelessSchema,
    description: s.optional(s.string()),
    capacity: s.int(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    dryRun: s.optional(s.boolean()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    sourceMetadata: s.optional(s.lazy(() => sourceMetadataSchema)),
    analyzeRuleGroup: s.optional(s.boolean()),
    summaryConfiguration: s.optional(s.lazy(() => summaryConfigurationSchema)),
    _keysMap: {
      ruleGroupName: "RuleGroupName",
      ruleGroup: "RuleGroup",
      firewallRuleGroup: "FirewallRuleGroup",
      ipsRuleGroup: "IpsRuleGroup",
      rules: "Rules",
      type: "Type",
      description: "Description",
      capacity: "Capacity",
      tags: "Tags",
      dryRun: "DryRun",
      encryptionConfiguration: "EncryptionConfiguration",
      sourceMetadata: "SourceMetadata",
      analyzeRuleGroup: "AnalyzeRuleGroup",
      summaryConfiguration: "SummaryConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
