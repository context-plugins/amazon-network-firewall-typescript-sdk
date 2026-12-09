import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { portRangeSchema, type PortRange } from "./port-range.js";
import { tcpFlagFieldSchema, type TcpFlagField } from "./tcp-flag-field.js";

export type MatchAttributes = {
  /**
   * The source IP addresses and address ranges to inspect for, in CIDR notation. If not specified,
   * this matches with any source address.
   */
  sources?: Address[];
  /**
   * The destination IP addresses and address ranges to inspect for, in CIDR notation. If not
   * specified, this matches with any destination address.
   */
  destinations?: Address[];
  /**
   * The source port to inspect for. You can specify an individual port, for example 1994 and you
   * can specify a port range, for example 1990:1994. To match with any port, specify ANY. If not
   * specified, this matches with any source port. This setting is only used for protocols 6 (TCP)
   * and 17 (UDP).
   */
  sourcePorts?: PortRange[];
  /**
   * The destination port to inspect for. You can specify an individual port, for example 1994 and
   * you can specify a port range, for example 1990:1994. To match with any port, specify ANY. This
   * setting is only used for protocols 6 (TCP) and 17 (UDP).
   */
  destinationPorts?: PortRange[];
  /**
   * The protocols to inspect for, specified using the assigned internet protocol number (IANA) for
   * each protocol. If not specified, this matches with any protocol.
   */
  protocols?: number[];
  /**
   * The TCP flags and masks to inspect for. If not specified, this matches with any settings. This
   * setting is only used for protocol 6 (TCP).
   */
  tcpFlags?: TcpFlagField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchAttributesSchema: Schema<MatchAttributes> = s.object<MatchAttributes>(
  {
    sources: s.optional(s.array(s.lazy(() => addressSchema))),
    destinations: s.optional(s.array(s.lazy(() => addressSchema))),
    sourcePorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    destinationPorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    protocols: s.optional(s.array(s.int())),
    tcpFlags: s.optional(s.array(s.lazy(() => tcpFlagFieldSchema))),
    _keysMap: {
      sources: "Sources",
      destinations: "Destinations",
      sourcePorts: "SourcePorts",
      destinationPorts: "DestinationPorts",
      protocols: "Protocols",
      tcpFlags: "TCPFlags",
    },
  },
  { additionalProperties: s.json() },
);
