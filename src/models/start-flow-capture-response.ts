import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOperationStatusSchema, type FlowOperationStatus } from "./flow-operation-status.js";

export type StartFlowCaptureResponse = {
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * A unique identifier for the flow operation. This ID is returned in the responses to start and
   * list commands. You provide to describe commands.
   */
  flowOperationId?: string;
  /**
   * Returns the status of the flow operation. This string is returned in the responses to start,
   * list, and describe commands. If the status is COMPLETED_WITH_ERRORS, results may be returned
   * with any number of Flows missing from the response. If the status is FAILED, Flows returned
   * will be empty.
   */
  flowOperationStatus?: FlowOperationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowCaptureResponseSchema: Schema<StartFlowCaptureResponse> =
  s.object<StartFlowCaptureResponse>(
    {
      firewallArn: s.optional(s.string()),
      flowOperationId: s.optional(s.string()),
      flowOperationStatus: s.optional(s.lazy(() => flowOperationStatusSchema)),
      _keysMap: {
        firewallArn: "FirewallArn",
        flowOperationId: "FlowOperationId",
        flowOperationStatus: "FlowOperationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
