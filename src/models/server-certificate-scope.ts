import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type ServerCertificateScope = {
  /**
   * The source IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not
   * specified, this matches with any source address.
   */
  sources?: Address[];
  /**
   * The destination IP addresses and address ranges to decrypt for inspection, in CIDR notation. If
   * not specified, this matches with any destination address.
   */
  destinations?: Address[];
  /**
   * The source ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If
   * not specified, this matches with any source port. You can specify individual ports, for example
   * 1994, and you can specify port ranges, such as 1990:1994.
   */
  sourcePorts?: PortRange[];
  /**
   * The destination ports to decrypt for inspection, in Transmission Control Protocol (TCP) format.
   * If not specified, this matches with any destination port. You can specify individual ports, for
   * example 1994, and you can specify port ranges, such as 1990:1994.
   */
  destinationPorts?: PortRange[];
  /**
   * The protocols to inspect for, specified using the assigned internet protocol number (IANA) for
   * each protocol. If not specified, this matches with any protocol. Network Firewall currently
   * supports only TCP.
   */
  protocols?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateScopeSchema: Schema<ServerCertificateScope> = s.object<ServerCertificateScope>(
  {
    sources: s.optional(s.array(s.lazy(() => addressSchema))),
    destinations: s.optional(s.array(s.lazy(() => addressSchema))),
    sourcePorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    destinationPorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    protocols: s.optional(s.array(s.int())),
    _keysMap: {
      sources: "Sources",
      destinations: "Destinations",
      sourcePorts: "SourcePorts",
      destinationPorts: "DestinationPorts",
      protocols: "Protocols",
    },
  },
  { additionalProperties: s.json() },
);
