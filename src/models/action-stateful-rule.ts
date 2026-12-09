import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines what Network Firewall should do with the packets in a traffic flow when the flow matches
 * the stateful rule criteria. For all actions, Network Firewall performs the specified action and
 * discontinues stateful inspection of the traffic flow. The actions for a stateful rule are defined
 * as follows: PASS - Permits the packets to go to the intended destination. DROP - Blocks the
 * packets from going to the intended destination and sends an alert log message, if alert logging
 * is configured in the Firewall LoggingConfiguration. ALERT - Sends an alert log message, if alert
 * logging is configured in
 */
export const ActionStatefulRule = {
  Pass: "PASS",
  Drop: "DROP",
  Alert: "ALERT",
  Reject: "REJECT",
} as const;
export type ActionStatefulRule = (typeof ActionStatefulRule)[keyof typeof ActionStatefulRule] | (string & {});

export const actionStatefulRuleSchema: EnumSchema<ActionStatefulRule> =
  s.enumOf<ActionStatefulRule>(ActionStatefulRule);
