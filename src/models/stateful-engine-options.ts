import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTimeoutsSchema, type FlowTimeouts } from "./flow-timeouts.js";
import { ruleOrderSchema, type RuleOrder } from "./rule-order.js";
import { streamExceptionPolicySchema, type StreamExceptionPolicy } from "./stream-exception-policy.js";

export type StatefulEngineOptions = {
  /**
   * Indicates how to manage the order of stateful rule evaluation for the policy. STRICT_ORDER is
   * the recommended option, but DEFAULT_ACTION_ORDER is the default option. With STRICT_ORDER,
   * provide your rules in the order that you want them to be evaluated. You can then choose one or
   * more default actions for packets that don't match any rules. Choose STRICT_ORDER to have the
   * stateful rules engine determine the evaluation order of your rules. The default action for this
   * rule order is PASS, followed by DROP, REJECT, and ALERT actions. Stateful rules are provided to
   * the rule engine as Suricata compati
   */
  ruleOrder?: RuleOrder;
  /**
   * Configures how Network Firewall processes traffic when a network connection breaks midstream.
   * Network connections can break due to disruptions in external networks or within the firewall
   * itself. DROP - Network Firewall fails closed and drops all subsequent traffic going to the
   * firewall. This is the default behavior. CONTINUE - Network Firewall continues to apply rules to
   * the subsequent traffic without context from traffic before the break. This impacts the behavior
   * of rules that depend on this context. For example, if you have a stateful rule to drop http
   * traffic, Network Firewall won't match
   */
  streamExceptionPolicy?: StreamExceptionPolicy;
  flowTimeouts?: FlowTimeouts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulEngineOptionsSchema: Schema<StatefulEngineOptions> = s.object<StatefulEngineOptions>(
  {
    ruleOrder: s.optional(s.lazy(() => ruleOrderSchema)),
    streamExceptionPolicy: s.optional(s.lazy(() => streamExceptionPolicySchema)),
    flowTimeouts: s.optional(s.lazy(() => flowTimeoutsSchema)),
    _keysMap: {
      ruleOrder: "RuleOrder",
      streamExceptionPolicy: "StreamExceptionPolicy",
      flowTimeouts: "FlowTimeouts",
    },
  },
  { additionalProperties: s.json() },
);
