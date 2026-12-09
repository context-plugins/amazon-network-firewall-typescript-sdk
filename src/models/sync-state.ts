import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import { natGatewayAttachmentSchema, type NatGatewayAttachment } from "./nat-gateway-attachment.js";
import { perObjectStatusSchema, type PerObjectStatus } from "./per-object-status.js";

export type SyncState = {
  attachment?: Attachment;
  /**
   * The configuration status of the firewall endpoint in a single VPC subnet. Network Firewall
   * provides each endpoint with the rules that are configured in the firewall policy. Each time you
   * add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules
   * in the endpoint, so it can properly filter network traffic.
   */
  config?: Record<string, PerObjectStatus>;
  /**
   * The status of the NAT gateway attachments for a proxy mode firewall in the Availability Zone.
   * This reflects the attachment of the firewall to each NAT gateway that proxies its traffic.
   */
  natGatewayAttachments?: NatGatewayAttachment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncStateSchema: Schema<SyncState> = s.object<SyncState>(
  {
    attachment: s.optional(s.lazy(() => attachmentSchema)),
    config: s.optional(
      s.record(
        s.string(),
        s.lazy(() => perObjectStatusSchema),
      ),
    ),
    natGatewayAttachments: s.optional(s.array(s.lazy(() => natGatewayAttachmentSchema))),
    _keysMap: {
      attachment: "Attachment",
      config: "Config",
      natGatewayAttachments: "NatGatewayAttachments",
    },
  },
  { additionalProperties: s.json() },
);
