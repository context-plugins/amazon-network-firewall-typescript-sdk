import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type Header = {
  /**
   * The protocol to inspect for. To specify all, you can use IP, because all traffic on Amazon Web
   * Services and on the internet is IP.
   */
  protocol: Protocol;
  /**
   * The source IP address or address range to inspect for, in CIDR notation. To match with any
   * address, specify ANY. Specify an IP address or a block of IP addresses in Classless
   * Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and
   * IPv6. Examples: To configure Network Firewall to inspect for the IP address 192.0.2.44, specify
   * 192.0.2.44/32. To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to
   * 192.0.2.255, specify 192.0.2.0/24. To configure Network Firewall to inspect for the IP address
   * 1111:0000:0000:0000:0000:0000:0000:0111, specif
   */
  source: string;
  /**
   * The source port to inspect for. You can specify an individual port, for example 1994 and you
   * can specify a port range, for example 1990:1994. To match with any port, specify ANY.
   */
  sourcePort: string;
  /**
   * The direction of traffic flow to inspect. If set to ANY, the inspection matches bidirectional
   * traffic, both from the source to the destination and from the destination to the source. If set
   * to FORWARD, the inspection only matches traffic going from the source to the destination.
   */
  direction: Direction;
  /**
   * The destination IP address or address range to inspect for, in CIDR notation. To match with any
   * address, specify ANY. Specify an IP address or a block of IP addresses in Classless
   * Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and
   * IPv6. Examples: To configure Network Firewall to inspect for the IP address 192.0.2.44, specify
   * 192.0.2.44/32. To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to
   * 192.0.2.255, specify 192.0.2.0/24. To configure Network Firewall to inspect for the IP address
   * 1111:0000:0000:0000:0000:0000:0000:0111, s
   */
  destination: string;
  /**
   * The destination port to inspect for. You can specify an individual port, for example 1994 and
   * you can specify a port range, for example 1990:1994. To match with any port, specify ANY.
   */
  destinationPort: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const headerSchema: Schema<Header> = s.object<Header>(
  {
    protocol: protocolSchema,
    source: s.string(),
    sourcePort: s.string(),
    direction: directionSchema,
    destination: s.string(),
    destinationPort: s.string(),
    _keysMap: {
      protocol: "Protocol",
      source: "Source",
      sourcePort: "SourcePort",
      direction: "Direction",
      destination: "Destination",
      destinationPort: "DestinationPort",
    },
  },
  { additionalProperties: s.json() },
);
