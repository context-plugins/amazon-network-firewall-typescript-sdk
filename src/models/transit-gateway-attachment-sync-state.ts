import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAttachmentStatusSchema,
  type TransitGatewayAttachmentStatus,
} from "./transit-gateway-attachment-status.js";

export type TransitGatewayAttachmentSyncState = {
  /** The unique identifier of the transit gateway attachment. */
  attachmentId?: string;
  /**
   * The current status of the transit gateway attachment. Valid values are: CREATING - The
   * attachment is being created DELETING - The attachment is being deleted DELETED - The attachment
   * has been deleted FAILED - The attachment creation has failed and cannot be recovered ERROR -
   * The attachment is in an error state that might be recoverable READY - The attachment is active
   * and processing traffic PENDING_ACCEPTANCE - The attachment is waiting to be accepted REJECTING
   * - The attachment is in the process of being rejected REJECTED - The attachment has been
   * rejected
   */
  transitGatewayAttachmentStatus?: TransitGatewayAttachmentStatus;
  /**
   * A message providing additional information about the current status, particularly useful when
   * the transit gateway attachment is in a non-READY state. Valid values are: CREATING - The
   * attachment is being created DELETING - The attachment is being deleted DELETED - The attachment
   * has been deleted FAILED - The attachment creation has failed and cannot be recovered ERROR -
   * The attachment is in an error state that might be recoverable READY - The attachment is active
   * and processing traffic PENDING_ACCEPTANCE - The attachment is waiting to be accepted REJECTING
   * - The attachment is in the process of
   */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayAttachmentSyncStateSchema: Schema<TransitGatewayAttachmentSyncState> =
  s.object<TransitGatewayAttachmentSyncState>(
    {
      attachmentId: s.optional(s.string()),
      transitGatewayAttachmentStatus: s.optional(s.lazy(() => transitGatewayAttachmentStatusSchema)),
      statusMessage: s.optional(s.string()),
      _keysMap: {
        attachmentId: "AttachmentId",
        transitGatewayAttachmentStatus: "TransitGatewayAttachmentStatus",
        statusMessage: "StatusMessage",
      },
    },
    { additionalProperties: s.json() },
  );
