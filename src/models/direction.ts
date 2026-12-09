import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The direction of traffic flow to inspect. If set to ANY, the inspection matches bidirectional
 * traffic, both from the source to the destination and from the destination to the source. If set
 * to FORWARD, the inspection only matches traffic going from the source to the destination.
 */
export const Direction = {
  Forward: "FORWARD",
  Any: "ANY",
} as const;
export type Direction = (typeof Direction)[keyof typeof Direction] | (string & {});

export const directionSchema: EnumSchema<Direction> = s.enumOf<Direction>(Direction);
