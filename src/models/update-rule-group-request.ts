import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { firewallRuleGroupSchema, type FirewallRuleGroup } from "./firewall-rule-group.js";
import { ipsRuleGroupSchema, type IpsRuleGroup } from "./ips-rule-group.js";
import { ruleGroupSchema, type RuleGroup } from "./rule-group.js";
import { sourceMetadataSchema, type SourceMetadata } from "./source-metadata.js";
import { summaryConfigurationSchema, type SummaryConfiguration } from "./summary-configuration.js";
import { typeStatefulSchema, type TypeStateful } from "./type-stateful.js";

export type UpdateRuleGroupRequest = {
  /**
   * A token used for optimistic locking. Network Firewall returns a token to your requests that
   * access the rule group. The token marks the state of the rule group resource at the time of the
   * request. To make changes to the rule group, you provide the token in your request. Network
   * Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved
   * it. If it has changed, the operation fails with an InvalidTokenException. If this happens,
   * retrieve the rule group again to get a current copy of it with a current token. Reapply your
   * changes as needed, then try the operation ag
   */
  updateToken: string;
  /**
   * The Amazon Resource Name (ARN) of the rule group. You must specify the ARN or the name, and you
   * can specify both.
   */
  ruleGroupArn?: string;
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupName?: string;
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
   * IPS engine rules, for use in a Next Generation policy. This setting is required for requests
   * that do not include the RuleGroupARN.
   */
  type?: TypeStateful;
  /** A description of the rule group. */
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
  sourceMetadata?: SourceMetadata;
  /**
   * Indicates whether you want Network Firewall to analyze the stateless rules in the rule group
   * for rule behavior such as asymmetric routing. If set to TRUE, Network Firewall runs the
   * analysis and then updates the rule group for you. To run the stateless rule group analyzer
   * without updating the rule group, set DryRun to TRUE.
   */
  analyzeRuleGroup?: boolean;
  summaryConfiguration?: SummaryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuleGroupRequestSchema: Schema<UpdateRuleGroupRequest> = s.object<UpdateRuleGroupRequest>(
  {
    updateToken: s.string(),
    ruleGroupArn: s.optional(s.string()),
    ruleGroupName: s.optional(s.string()),
    ruleGroup: s.optional(s.lazy(() => ruleGroupSchema)),
    firewallRuleGroup: s.optional(s.lazy(() => firewallRuleGroupSchema)),
    ipsRuleGroup: s.optional(s.lazy(() => ipsRuleGroupSchema)),
    rules: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeStatefulSchema)),
    description: s.optional(s.string()),
    dryRun: s.optional(s.boolean()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    sourceMetadata: s.optional(s.lazy(() => sourceMetadataSchema)),
    analyzeRuleGroup: s.optional(s.boolean()),
    summaryConfiguration: s.optional(s.lazy(() => summaryConfigurationSchema)),
    _keysMap: {
      updateToken: "UpdateToken",
      ruleGroupArn: "RuleGroupArn",
      ruleGroupName: "RuleGroupName",
      ruleGroup: "RuleGroup",
      firewallRuleGroup: "FirewallRuleGroup",
      ipsRuleGroup: "IpsRuleGroup",
      rules: "Rules",
      type: "Type",
      description: "Description",
      dryRun: "DryRun",
      encryptionConfiguration: "EncryptionConfiguration",
      sourceMetadata: "SourceMetadata",
      analyzeRuleGroup: "AnalyzeRuleGroup",
      summaryConfiguration: "SummaryConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
