import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsNetworkFirewallOperationsApiSchema,
  type TypeAwsNetworkFirewallOperationsApi,
} from "./type-aws-network-firewall-operations-api.js";

export type DescribeRuleGroupSummaryRequest = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupName?: string;
  /**
   * Required. The Amazon Resource Name (ARN) of the rule group. You must specify the ARN or the
   * name, and you can specify both.
   */
  ruleGroupArn?: string;
  /**
   * The type of rule group you want a summary for. This is a required field. Valid value: STATEFUL
   * Note that STATELESS exists but is not currently supported. If you provide STATELESS, an
   * exception is returned.
   */
  type?: TypeAwsNetworkFirewallOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleGroupSummaryRequestSchema: Schema<DescribeRuleGroupSummaryRequest> =
  s.object<DescribeRuleGroupSummaryRequest>(
    {
      ruleGroupName: s.optional(s.string()),
      ruleGroupArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAwsNetworkFirewallOperationsApiSchema)),
      _keysMap: {
        ruleGroupName: "RuleGroupName",
        ruleGroupArn: "RuleGroupArn",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
