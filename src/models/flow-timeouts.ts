import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowTimeouts = {
  /**
   * The number of seconds that can pass without any TCP traffic sent through the firewall before
   * the firewall determines that the connection is idle. After the idle timeout passes, data
   * packets are dropped, however, the next TCP SYN packet is considered a new flow and is processed
   * by the firewall. Clients or targets can use TCP keepalive packets to reset the idle timeout.
   * You can define the TcpIdleTimeoutSeconds value to be between 60 and 6000 seconds. If no value
   * is provided, it defaults to 350 seconds.
   */
  tcpIdleTimeoutSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTimeoutsSchema: Schema<FlowTimeouts> = s.object<FlowTimeouts>(
  {
    tcpIdleTimeoutSeconds: s.optional(s.int()),
    _keysMap: {
      tcpIdleTimeoutSeconds: "TcpIdleTimeoutSeconds",
    },
  },
  { additionalProperties: s.json() },
);
