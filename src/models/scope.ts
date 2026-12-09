import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of the request. The default setting of ACCOUNT or a setting of NULL returns all of the
 * rule groups in your account. A setting of MANAGED returns all available managed rule groups.
 */
export const Scope = {
  Managed: "MANAGED",
  Account: "ACCOUNT",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
