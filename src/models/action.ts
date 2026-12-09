import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that changes the rule group from DROP to ALERT. This only applies to managed rule
 * groups.
 */
export const Action = {
  DropToAlert: "DROP_TO_ALERT",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
