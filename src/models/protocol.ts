import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol to inspect for. To specify all, you can use IP, because all traffic on Amazon Web
 * Services and on the internet is IP.
 */
export const Protocol = {
  Ip: "IP",
  Tcp: "TCP",
  Udp: "UDP",
  Icmp: "ICMP",
  Http: "HTTP",
  Ftp: "FTP",
  Tls: "TLS",
  Smb: "SMB",
  Dns: "DNS",
  Dcerpc: "DCERPC",
  Ssh: "SSH",
  Smtp: "SMTP",
  Imap: "IMAP",
  Msn: "MSN",
  Krb5: "KRB5",
  Ikev2: "IKEV2",
  Tftp: "TFTP",
  Ntp: "NTP",
  Dhcp: "DHCP",
  Http2: "HTTP2",
  Quic: "QUIC",
} as const;
export type Protocol = (typeof Protocol)[keyof typeof Protocol] | (string & {});

export const protocolSchema: EnumSchema<Protocol> = s.enumOf<Protocol>(Protocol);
