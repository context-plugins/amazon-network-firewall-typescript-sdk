import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the container association. */
export const StatusVariantTirdpg = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusVariantTirdpg =
  | (typeof StatusVariantTirdpg)[keyof typeof StatusVariantTirdpg]
  | (string & {});

export const statusVariantTirdpgSchema: EnumSchema<StatusVariantTirdpg> =
  s.enumOf<StatusVariantTirdpg>(StatusVariantTirdpg);
