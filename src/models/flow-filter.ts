import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";

export type FlowFilter = {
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
  protocols?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowFilterSchema: Schema<FlowFilter> = s.object<FlowFilter>(
  {
    sourceAddress: s.optional(s.lazy(() => addressSchema)),
    destinationAddress: s.optional(s.lazy(() => addressSchema)),
    sourcePort: s.optional(s.string()),
    destinationPort: s.optional(s.string()),
    protocols: s.optional(s.array(s.string())),
    _keysMap: {
      sourceAddress: "SourceAddress",
      destinationAddress: "DestinationAddress",
      sourcePort: "SourcePort",
      destinationPort: "DestinationPort",
      protocols: "Protocols",
    },
  },
  { additionalProperties: s.json() },
);
