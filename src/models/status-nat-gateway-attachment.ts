import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the NAT gateway attachment. When this value is READY, the attachment is
 * available to proxy traffic. Otherwise, this value reflects its state, for example CREATING or
 * DELETING.
 */
export const StatusNatGatewayAttachment = {
  Creating: "CREATING",
  Ready: "READY",
  Updating: "UPDATING",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusNatGatewayAttachment =
  | (typeof StatusNatGatewayAttachment)[keyof typeof StatusNatGatewayAttachment]
  | (string & {});

export const statusNatGatewayAttachmentSchema: EnumSchema<StatusNatGatewayAttachment> =
  s.enumOf<StatusNatGatewayAttachment>(StatusNatGatewayAttachment);
