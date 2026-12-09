import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statefulRuleGroupOverrideSchema,
  type StatefulRuleGroupOverride,
} from "./stateful-rule-group-override.js";

export type StatefulRuleGroupReference = {
  /** The Amazon Resource Name (ARN) of the stateful rule group. */
  resourceArn: string;
  /**
   * An integer setting that indicates the order in which to run the stateful rule groups in a
   * single FirewallPolicy. This setting only applies to firewall policies that specify the
   * STRICT_ORDER rule order in the stateful engine options settings. Network Firewall evalutes each
   * stateful rule group against a packet starting with the group that has the lowest priority
   * setting. You must ensure that the priority settings are unique within each policy. You can
   * change the priority settings of your rule groups at any time. To make it easier to insert rule
   * groups later, number them so there's a wide range i
   */
  priority?: number;
  override?: StatefulRuleGroupOverride;
  /**
   * Network Firewall plans to augment the active threat defense managed rule group with an
   * additional deep threat inspection capability. When this capability is released, Amazon Web
   * Services will analyze service logs of network traffic processed by these rule groups to
   * identify threat indicators across customers. Amazon Web Services will use these threat
   * indicators to improve the active threat defense managed rule groups and protect the security of
   * Amazon Web Services customers and services. Customers can opt-out of deep threat inspection at
   * any time through the Network Firewall console or API. Wh
   */
  deepThreatInspection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulRuleGroupReferenceSchema: Schema<StatefulRuleGroupReference> =
  s.object<StatefulRuleGroupReference>(
    {
      resourceArn: s.string(),
      priority: s.optional(s.int()),
      override: s.optional(s.lazy(() => statefulRuleGroupOverrideSchema)),
      deepThreatInspection: s.optional(s.boolean()),
      _keysMap: {
        resourceArn: "ResourceArn",
        priority: "Priority",
        override: "Override",
        deepThreatInspection: "DeepThreatInspection",
      },
    },
    { additionalProperties: s.json() },
  );
