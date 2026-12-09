import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleOutputFormatSchema, type RuleOutputFormat } from "./rule-output-format.js";
import { typeStatefulSchema, type TypeStateful } from "./type-stateful.js";

export type DescribeRuleGroupRequest = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupName?: string;
  /**
   * The Amazon Resource Name (ARN) of the rule group. You must specify the ARN or the name, and you
   * can specify both.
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
  /**
   * Indicates whether you want Network Firewall to analyze the stateless rules in the rule group
   * for rule behavior such as asymmetric routing. If set to TRUE, Network Firewall runs the
   * analysis.
   */
  analyzeRuleGroup?: boolean;
  /**
   * For a firewall engine rule group, the format in which to return the rules. Specify one of the
   * following values: FIREWALL_RULES - Returns the rules as structured FirewallRule objects.
   * RULES_STRING - Returns the rules as a Suricata-compatible firewall-mode rule string. If you
   * don't specify a format, Network Firewall returns the rules in the format you provided them in.
   * This setting applies only to FIREWALL and IPS rule groups; IPS engine rule groups support only
   * RULES_STRING.
   */
  ruleOutputFormat?: RuleOutputFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleGroupRequestSchema: Schema<DescribeRuleGroupRequest> =
  s.object<DescribeRuleGroupRequest>(
    {
      ruleGroupName: s.optional(s.string()),
      ruleGroupArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeStatefulSchema)),
      analyzeRuleGroup: s.optional(s.boolean()),
      ruleOutputFormat: s.optional(s.lazy(() => ruleOutputFormatSchema)),
      _keysMap: {
        ruleGroupName: "RuleGroupName",
        ruleGroupArn: "RuleGroupArn",
        type: "Type",
        analyzeRuleGroup: "AnalyzeRuleGroup",
        ruleOutputFormat: "RuleOutputFormat",
      },
    },
    { additionalProperties: s.json() },
  );
