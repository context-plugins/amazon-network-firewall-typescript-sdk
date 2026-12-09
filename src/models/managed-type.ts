import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the general category of the Amazon Web Services managed rule group. */
export const ManagedType = {
  AwsManagedThreatSignatures: "AWS_MANAGED_THREAT_SIGNATURES",
  AwsManagedDomainLists: "AWS_MANAGED_DOMAIN_LISTS",
  ActiveThreatDefense: "ACTIVE_THREAT_DEFENSE",
  PartnerManaged: "PARTNER_MANAGED",
} as const;
export type ManagedType = (typeof ManagedType)[keyof typeof ManagedType] | (string & {});

export const managedTypeSchema: EnumSchema<ManagedType> = s.enumOf<ManagedType>(ManagedType);
