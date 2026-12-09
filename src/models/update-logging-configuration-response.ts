import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigurationSchema, type LoggingConfiguration } from "./logging-configuration.js";

export type UpdateLoggingConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it.
   */
  firewallName?: string;
  loggingConfiguration?: LoggingConfiguration;
  /**
   * A boolean that reflects whether or not the firewall monitoring dashboard is enabled on a
   * firewall. Returns TRUE when the firewall monitoring dashboard is enabled on the firewall.
   * Returns FALSE when the firewall monitoring dashboard is not enabled on the firewall.
   */
  enableMonitoringDashboard?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLoggingConfigurationResponseSchema: Schema<UpdateLoggingConfigurationResponse> =
  s.object<UpdateLoggingConfigurationResponse>(
    {
      firewallArn: s.optional(s.string()),
      firewallName: s.optional(s.string()),
      loggingConfiguration: s.optional(s.lazy(() => loggingConfigurationSchema)),
      enableMonitoringDashboard: s.optional(s.boolean()),
      _keysMap: {
        firewallArn: "FirewallArn",
        firewallName: "FirewallName",
        loggingConfiguration: "LoggingConfiguration",
        enableMonitoringDashboard: "EnableMonitoringDashboard",
      },
    },
    { additionalProperties: s.json() },
  );
