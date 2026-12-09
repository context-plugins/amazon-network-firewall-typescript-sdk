import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Detailed information about the current status of a TLSInspectionConfiguration. You can retrieve
 * this for a TLS inspection configuration by calling DescribeTLSInspectionConfiguration and
 * providing the TLS inspection configuration name and ARN.
 */
export const TlsInspectionConfigurationStatus = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Updating: "UPDATING",
} as const;
export type TlsInspectionConfigurationStatus =
  | (typeof TlsInspectionConfigurationStatus)[keyof typeof TlsInspectionConfigurationStatus]
  | (string & {});

export const tlsInspectionConfigurationStatusSchema: EnumSchema<TlsInspectionConfigurationStatus> =
  s.enumOf<TlsInspectionConfigurationStatus>(TlsInspectionConfigurationStatus);
