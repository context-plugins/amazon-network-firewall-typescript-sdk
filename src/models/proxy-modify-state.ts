import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current modification status of the Proxy. */
export const ProxyModifyState = {
  Modifying: "MODIFYING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type ProxyModifyState = (typeof ProxyModifyState)[keyof typeof ProxyModifyState] | (string & {});

export const proxyModifyStateSchema: EnumSchema<ProxyModifyState> =
  s.enumOf<ProxyModifyState>(ProxyModifyState);
