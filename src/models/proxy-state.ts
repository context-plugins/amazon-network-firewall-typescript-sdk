import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current attachment/detachment status of the Proxy. */
export const ProxyState = {
  Attaching: "ATTACHING",
  Attached: "ATTACHED",
  Detaching: "DETACHING",
  Detached: "DETACHED",
  AttachFailed: "ATTACH_FAILED",
  DetachFailed: "DETACH_FAILED",
} as const;
export type ProxyState = (typeof ProxyState)[keyof typeof ProxyState] | (string & {});

export const proxyStateSchema: EnumSchema<ProxyState> = s.enumOf<ProxyState>(ProxyState);
