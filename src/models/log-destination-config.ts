import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logDestinationTypeSchema, type LogDestinationType } from "./log-destination-type.js";
import { logTypeSchema, type LogType } from "./log-type.js";

export type LogDestinationConfig = {
  /**
   * The type of log to record. You can record the following types of logs from your Network
   * Firewall stateful engine. ALERT - Logs for traffic that matches your stateful rules and that
   * have an action that sends an alert. A stateful rule sends alerts for the rule actions DROP,
   * ALERT, and REJECT. For more information, see StatefulRule. FLOW - Standard network traffic flow
   * logs. The stateful rules engine records flow logs for all network traffic that it receives.
   * Each flow log record captures the network flow for a specific standard stateless rule group.
   * TLS - Logs for events that are related to TLS
   */
  logType: LogType;
  /**
   * The type of storage destination to send these logs to. You can send logs to an Amazon S3
   * bucket, a CloudWatch log group, or a Firehose delivery stream.
   */
  logDestinationType: LogDestinationType;
  /**
   * The named location for the logs, provided in a key:value mapping that is specific to the chosen
   * destination type. For an Amazon S3 bucket, provide the name of the bucket, with key bucketName,
   * and optionally provide a prefix, with key prefix. The following example specifies an Amazon S3
   * bucket named DOC-EXAMPLE-BUCKET and the prefix alerts: "LogDestination": { "bucketName":
   * "DOC-EXAMPLE-BUCKET", "prefix": "alerts" } For a CloudWatch log group, provide the name of the
   * CloudWatch log group, with key logGroup. The following example specifies a log group named
   * alert-log-group: "LogDestination": { "
   */
  logDestination: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logDestinationConfigSchema: Schema<LogDestinationConfig> = s.object<LogDestinationConfig>(
  {
    logType: logTypeSchema,
    logDestinationType: logDestinationTypeSchema,
    logDestination: s.record(s.string(), s.string()),
    _keysMap: {
      logType: "LogType",
      logDestinationType: "LogDestinationType",
      logDestination: "LogDestination",
    },
  },
  { additionalProperties: s.json() },
);
