import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigurationSchema, type LoggingConfiguration } from "./logging-configuration.js";

export type UpdateLoggingConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  loggingConfiguration?: LoggingConfiguration;
  /**
   * A boolean that lets you enable or disable the detailed firewall monitoring dashboard on the
   * firewall. The monitoring dashboard provides comprehensive visibility into your firewall's flow
   * logs and alert logs. After you enable detailed monitoring, you can access these dashboards
   * directly from the Monitoring page of the Network Firewall console. Specify TRUE to enable the
   * the detailed monitoring dashboard on the firewall. Specify FALSE to disable the the detailed
   * monitoring dashboard on the firewall.
   */
  enableMonitoringDashboard?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLoggingConfigurationRequestSchema: Schema<UpdateLoggingConfigurationRequest> =
  s.object<UpdateLoggingConfigurationRequest>(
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
