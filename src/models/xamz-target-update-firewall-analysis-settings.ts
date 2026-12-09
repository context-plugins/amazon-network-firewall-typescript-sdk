import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFirewallAnalysisSettings = {
  NetworkFirewall20201112UpdateFirewallAnalysisSettings:
    "NetworkFirewall_20201112.UpdateFirewallAnalysisSettings",
} as const;
export type XAmzTargetUpdateFirewallAnalysisSettings =
  | (typeof XAmzTargetUpdateFirewallAnalysisSettings)[keyof typeof XAmzTargetUpdateFirewallAnalysisSettings]
  | (string & {});

export const xAmzTargetUpdateFirewallAnalysisSettingsSchema: EnumSchema<XAmzTargetUpdateFirewallAnalysisSettings> =
  s.enumOf<XAmzTargetUpdateFirewallAnalysisSettings>(XAmzTargetUpdateFirewallAnalysisSettings);
