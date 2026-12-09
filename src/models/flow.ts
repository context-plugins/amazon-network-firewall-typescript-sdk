import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";

export type Flow = {
  sourceAddress?: Address;
  destinationAddress?: Address;
  /**
   * The source port to inspect for. You can specify an individual port, for example 1994 and you
   * can specify a port range, for example 1990:1994. To match with any port, specify ANY.
   */
  sourcePort?: string;
  /**
   * The destination port to inspect for. You can specify an individual port, for example 1994 and
   * you can specify a port range, for example 1990:1994. To match with any port, specify ANY.
   */
  destinationPort?: string;
  /**
   * The protocols to inspect for, specified using the assigned internet protocol number (IANA) for
   * each protocol. If not specified, this matches with any protocol.
   */
  protocol?: string;
  /** Returned as info about age of the flows identified by the flow operation. */
  age?: number;
  /** Returns the total number of data packets received or transmitted in a flow. */
  packetCount?: number;
  /** Returns the number of bytes received or transmitted in a specific flow. */
  byteCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowSchema: Schema<Flow> = s.object<Flow>(
  {
    sourceAddress: s.optional(s.lazy(() => addressSchema)),
    destinationAddress: s.optional(s.lazy(() => addressSchema)),
    sourcePort: s.optional(s.string()),
    destinationPort: s.optional(s.string()),
    protocol: s.optional(s.string()),
    age: s.optional(s.int()),
    packetCount: s.optional(s.int()),
    byteCount: s.optional(s.int()),
    _keysMap: {
      sourceAddress: "SourceAddress",
      destinationAddress: "DestinationAddress",
      sourcePort: "SourcePort",
      destinationPort: "DestinationPort",
      protocol: "Protocol",
      age: "Age",
      packetCount: "PacketCount",
      byteCount: "ByteCount",
    },
  },
  { additionalProperties: s.json() },
);
