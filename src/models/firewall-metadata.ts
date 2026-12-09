import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirewallMetadata = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it.
   */
  firewallName?: string;
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * The unique identifier of the transit gateway attachment associated with this firewall. This
   * field is only present for transit gateway-attached firewalls.
   */
  transitGatewayAttachmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallMetadataSchema: Schema<FirewallMetadata> = s.object<FirewallMetadata>(
  {
    firewallName: s.optional(s.string()),
    firewallArn: s.optional(s.string()),
    transitGatewayAttachmentId: s.optional(s.string()),
    _keysMap: {
      firewallName: "FirewallName",
      firewallArn: "FirewallArn",
      transitGatewayAttachmentId: "TransitGatewayAttachmentId",
    },
  },
  { additionalProperties: s.json() },
);
