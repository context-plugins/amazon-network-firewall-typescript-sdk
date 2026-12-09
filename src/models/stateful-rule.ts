import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionStatefulRuleSchema, type ActionStatefulRule } from "./action-stateful-rule.js";
import { headerSchema, type Header } from "./header.js";
import { ruleOptionSchema, type RuleOption } from "./rule-option.js";

export type StatefulRule = {
  /**
   * Defines what Network Firewall should do with the packets in a traffic flow when the flow
   * matches the stateful rule criteria. For all actions, Network Firewall performs the specified
   * action and discontinues stateful inspection of the traffic flow. The actions for a stateful
   * rule are defined as follows: PASS - Permits the packets to go to the intended destination. DROP
   * - Blocks the packets from going to the intended destination and sends an alert log message, if
   * alert logging is configured in the Firewall LoggingConfiguration. ALERT - Sends an alert log
   * message, if alert logging is configured in
   */
  action: ActionStatefulRule;
  header: Header;
  /** Additional options for the rule. These are the Suricata RuleOptions settings. */
  ruleOptions: RuleOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulRuleSchema: Schema<StatefulRule> = s.object<StatefulRule>(
  {
    action: actionStatefulRuleSchema,
    header: headerSchema,
    ruleOptions: s.array(s.lazy(() => ruleOptionSchema)),
    _keysMap: {
      action: "Action",
      header: "Header",
      ruleOptions: "RuleOptions",
    },
  },
  { additionalProperties: s.json() },
);
