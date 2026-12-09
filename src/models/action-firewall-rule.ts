import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that the firewall engine takes on traffic that matches the rule. The firewall engine
 * supports the following actions: ACCEPT - Allow the traffic. DROP - Block the traffic and
 * discontinue inspection. REJECT - Block the traffic and send a TCP reset packet back to the
 * client. REJECT_DST - Block the traffic and send a TCP reset packet to the destination.
 * REJECT_BOTH - Block the traffic and send a TCP reset packet to both the client and the
 * destination. You combine the action with an action scope, for example accept:flow. To send
 * accepted traffic straight to its destination and skip the I
 */
export const ActionFirewallRule = {
  Accept: "ACCEPT",
  Drop: "DROP",
  Reject: "REJECT",
  RejectDst: "REJECT_DST",
  RejectBoth: "REJECT_BOTH",
} as const;
export type ActionFirewallRule = (typeof ActionFirewallRule)[keyof typeof ActionFirewallRule] | (string & {});

export const actionFirewallRuleSchema: EnumSchema<ActionFirewallRule> =
  s.enumOf<ActionFirewallRule>(ActionFirewallRule);
