import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeStatefulSchema, type TypeStateful } from "./type-stateful.js";

export type DescribeRuleGroupMetadataRequest = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupName?: string;
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupArn?: string;
  /**
   * Indicates the type of the rule group. Valid values are: STATELESS - Stateless rules, for use in
   * a Classic Network Firewall policy. STATEFUL - Stateful rules, for use in a Classic Network
   * Firewall policy. FIREWALL - Firewall engine rules, for use in a Next Generation policy. IPS -
   * IPS engine rules, for use in a Next Generation policy. This setting is required for requests
   * that do not include the RuleGroupARN.
   */
  type?: TypeStateful;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleGroupMetadataRequestSchema: Schema<DescribeRuleGroupMetadataRequest> =
  s.object<DescribeRuleGroupMetadataRequest>(
    {
      ruleGroupName: s.optional(s.string()),
      ruleGroupArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeStatefulSchema)),
      _keysMap: {
        ruleGroupName: "RuleGroupName",
        ruleGroupArn: "RuleGroupArn",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
