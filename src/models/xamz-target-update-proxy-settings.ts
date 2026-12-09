import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProxySettings = {
  NetworkFirewall20201112UpdateProxySettings: "NetworkFirewall_20201112.UpdateProxySettings",
} as const;
export type XAmzTargetUpdateProxySettings =
  | (typeof XAmzTargetUpdateProxySettings)[keyof typeof XAmzTargetUpdateProxySettings]
  | (string & {});

export const xAmzTargetUpdateProxySettingsSchema: EnumSchema<XAmzTargetUpdateProxySettings> =
  s.enumOf<XAmzTargetUpdateProxySettings>(XAmzTargetUpdateProxySettings);
