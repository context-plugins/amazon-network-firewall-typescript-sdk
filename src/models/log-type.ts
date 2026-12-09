import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of log to record. You can record the following types of logs from your Network Firewall
 * stateful engine. ALERT - Logs for traffic that matches your stateful rules and that have an
 * action that sends an alert. A stateful rule sends alerts for the rule actions DROP, ALERT, and
 * REJECT. For more information, see StatefulRule. FLOW - Standard network traffic flow logs. The
 * stateful rules engine records flow logs for all network traffic that it receives. Each flow log
 * record captures the network flow for a specific standard stateless rule group. TLS - Logs for
 * events that are related to TLS
 */
export const LogType = {
  Alert: "ALERT",
  Flow: "FLOW",
  Tls: "TLS",
} as const;
export type LogType = (typeof LogType)[keyof typeof LogType] | (string & {});

export const logTypeSchema: EnumSchema<LogType> = s.enumOf<LogType>(LogType);
