import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisResultSchema, type AnalysisResult } from "./analysis-result.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { ruleGroupStatusSchema, type RuleGroupStatus } from "./rule-group-status.js";
import { sourceMetadataSchema, type SourceMetadata } from "./source-metadata.js";
import { summaryConfigurationSchema, type SummaryConfiguration } from "./summary-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeStatelessSchema, type TypeStateless } from "./type-stateless.js";

export type RuleGroupResponse = {
  /**
   * The Amazon Resource Name (ARN) of the rule group. If this response is for a create request that
   * had DryRun set to TRUE, then this ARN is a placeholder that isn't attached to a valid resource.
   */
  ruleGroupArn: string;
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it.
   */
  ruleGroupName: string;
  /** The unique identifier for the rule group. */
  ruleGroupId: string;
  /** A description of the rule group. */
  description?: string;
  /**
   * Indicates the type of the rule group. Valid values are: STATELESS - Stateless rules, for use in
   * a Classic Network Firewall policy. STATEFUL - Stateful rules, for use in a Classic Network
   * Firewall policy. FIREWALL - Firewall engine rules, for use in a Next Generation policy. IPS -
   * IPS engine rules, for use in a Next Generation policy.
   */
  type?: TypeStateless;
  /**
   * The maximum operating resources that this rule group can use. Rule group capacity is fixed at
   * creation. When you update a rule group, you are limited to this capacity. When you reference a
   * rule group from a firewall policy, Network Firewall reserves this capacity for the rule group.
   * You can retrieve the capacity that would be required for a rule group before you create the
   * rule group by calling CreateRuleGroup with DryRun set to TRUE.
   */
  capacity?: number;
  /** Detailed information about the current status of a rule group. */
  ruleGroupStatus?: RuleGroupStatus;
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  /** The number of capacity units currently consumed by the rule group rules. */
  consumedCapacity?: number;
  /** The number of firewall policies that use this rule group. */
  numberOfAssociations?: number;
  encryptionConfiguration?: EncryptionConfiguration;
  sourceMetadata?: SourceMetadata;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Simple Notification Service SNS topic that's used
   * to record changes to the managed rule group. You can subscribe to the SNS topic to receive
   * notifications when the managed rule group is modified, such as for new versions and for version
   * expiration. For more information, see the Amazon Simple Notification Service Developer Guide..
   */
  snsTopic?: string;
  /** The last time that the rule group was changed. */
  lastModifiedTime?: Date;
  /**
   * The list of analysis results for AnalyzeRuleGroup. If you set AnalyzeRuleGroup to TRUE in
   * CreateRuleGroup, UpdateRuleGroup, or DescribeRuleGroup, Network Firewall analyzes the rule
   * group and identifies the rules that might adversely effect your firewall's functionality. For
   * example, if Network Firewall detects a rule that's routing traffic asymmetrically, which
   * impacts the service's ability to properly process traffic, the service includes the rule in the
   * list of analysis results.
   */
  analysisResults?: AnalysisResult[];
  summaryConfiguration?: SummaryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleGroupResponseSchema: Schema<RuleGroupResponse> = s.object<RuleGroupResponse>(
  {
    ruleGroupArn: s.string(),
    ruleGroupName: s.string(),
    ruleGroupId: s.string(),
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeStatelessSchema)),
    capacity: s.optional(s.int()),
    ruleGroupStatus: s.optional(s.lazy(() => ruleGroupStatusSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    consumedCapacity: s.optional(s.int()),
    numberOfAssociations: s.optional(s.int()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    sourceMetadata: s.optional(s.lazy(() => sourceMetadataSchema)),
    snsTopic: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    analysisResults: s.optional(s.array(s.lazy(() => analysisResultSchema))),
    summaryConfiguration: s.optional(s.lazy(() => summaryConfigurationSchema)),
    _keysMap: {
      ruleGroupArn: "RuleGroupArn",
      ruleGroupName: "RuleGroupName",
      ruleGroupId: "RuleGroupId",
      description: "Description",
      type: "Type",
      capacity: "Capacity",
      ruleGroupStatus: "RuleGroupStatus",
      tags: "Tags",
      consumedCapacity: "ConsumedCapacity",
      numberOfAssociations: "NumberOfAssociations",
      encryptionConfiguration: "EncryptionConfiguration",
      sourceMetadata: "SourceMetadata",
      snsTopic: "SnsTopic",
      lastModifiedTime: "LastModifiedTime",
      analysisResults: "AnalysisResults",
      summaryConfiguration: "SummaryConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
