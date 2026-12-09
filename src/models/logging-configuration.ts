import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logDestinationConfigSchema, type LogDestinationConfig } from "./log-destination-config.js";

export type LoggingConfiguration = {
  /**
   * Defines the logging destinations for the logs for a firewall. Network Firewall generates logs
   * for stateful rule groups.
   */
  logDestinationConfigs: LogDestinationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingConfigurationSchema: Schema<LoggingConfiguration> = s.object<LoggingConfiguration>(
  {
    logDestinationConfigs: s.array(s.lazy(() => logDestinationConfigSchema)),
    _keysMap: {
      logDestinationConfigs: "LogDestinationConfigs",
    },
  },
  { additionalProperties: s.json() },
);
