import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusNatGatewayAttachmentSchema,
  type StatusNatGatewayAttachment,
} from "./status-nat-gateway-attachment.js";

export type NatGatewayAttachment = {
  /** A unique identifier for the NAT gateway to use with proxy resources. */
  natGatewayId: string;
  /**
   * The current status of the NAT gateway attachment. When this value is READY, the attachment is
   * available to proxy traffic. Otherwise, this value reflects its state, for example CREATING or
   * DELETING.
   */
  status: StatusNatGatewayAttachment;
  /**
   * If Network Firewall encounters an issue with the NAT gateway attachment, it populates this with
   * an explanation of the problem.
   */
  statusMessage?: string;
  /**
   * The DNS name that resolves to the firewall's proxy for traffic sent through this NAT gateway
   * attachment.
   */
  dnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewayAttachmentSchema: Schema<NatGatewayAttachment> = s.object<NatGatewayAttachment>(
  {
    natGatewayId: s.string(),
    status: statusNatGatewayAttachmentSchema,
    statusMessage: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    _keysMap: {
      natGatewayId: "NatGatewayId",
      status: "Status",
      statusMessage: "StatusMessage",
      dnsName: "DnsName",
    },
  },
  { additionalProperties: s.json() },
);
