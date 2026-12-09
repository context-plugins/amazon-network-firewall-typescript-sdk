import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the firewall endpoint instantiation in the subnet. When this value is
 * READY, the endpoint is available to handle network traffic. Otherwise, this value reflects its
 * state, for example CREATING or DELETING.
 */
export const Status = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Failed: "FAILED",
  Error: "ERROR",
  Scaling: "SCALING",
  Ready: "READY",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
