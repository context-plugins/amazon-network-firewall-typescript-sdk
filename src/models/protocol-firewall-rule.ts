import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol of the rule's hook. The protocol is derived from the hook and must match the hook's
 * protocol prefix. Network Firewall rejects a rule whose protocol doesn't match its hook.
 */
export const ProtocolFirewallRule = {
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
  Msn: "MSN",
  Krb5: "KRB5",
  Ikev2: "IKEV2",
  Tftp: "TFTP",
  Ntp: "NTP",
  Dhcp: "DHCP",
  Http2: "HTTP2",
  Quic: "QUIC",
  Icmpv4: "ICMPV4",
  Icmpv6: "ICMPV6",
  Sctp: "SCTP",
  Ipv4: "IPV4",
  Ipv6: "IPV6",
  Doh2: "DOH2",
  FtpData: "FTP_DATA",
  Nfs: "NFS",
  Rdp: "RDP",
  Rfb: "RFB",
  Mqtt: "MQTT",
  Pgsql: "PGSQL",
  Snmp: "SNMP",
  Telnet: "TELNET",
  Websocket: "WEBSOCKET",
  Ldap: "LDAP",
  Pop3: "POP3",
  Mdns: "MDNS",
  BittorrentDht: "BITTORRENT_DHT",
  Dnp3: "DNP3",
} as const;
export type ProtocolFirewallRule =
  | (typeof ProtocolFirewallRule)[keyof typeof ProtocolFirewallRule]
  | (string & {});

export const protocolFirewallRuleSchema: EnumSchema<ProtocolFirewallRule> =
  s.enumOf<ProtocolFirewallRule>(ProtocolFirewallRule);
