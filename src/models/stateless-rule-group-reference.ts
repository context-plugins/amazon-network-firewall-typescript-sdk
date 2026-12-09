import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatelessRuleGroupReference = {
  /** The Amazon Resource Name (ARN) of the stateless rule group. */
  resourceArn: string;
  /**
   * An integer setting that indicates the order in which to run the stateless rule groups in a
   * single FirewallPolicy. Network Firewall applies each stateless rule group to a packet starting
   * with the group that has the lowest priority setting. You must ensure that the priority settings
   * are unique within each policy.
   */
  priority: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statelessRuleGroupReferenceSchema: Schema<StatelessRuleGroupReference> =
  s.object<StatelessRuleGroupReference>(
    {
      resourceArn: s.string(),
      priority: s.int(),
      _keysMap: {
        resourceArn: "ResourceArn",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
