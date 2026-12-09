import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the container association. For a new container association, the status is
 * CREATING.
 */
export const StatusAwsNetworkFirewallContainerAssociationApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StatusAwsNetworkFirewallContainerAssociationApi =
  | (typeof StatusAwsNetworkFirewallContainerAssociationApi)[keyof typeof StatusAwsNetworkFirewallContainerAssociationApi]
  | (string & {});

export const statusAwsNetworkFirewallContainerAssociationApiSchema: EnumSchema<StatusAwsNetworkFirewallContainerAssociationApi> =
  s.enumOf<StatusAwsNetworkFirewallContainerAssociationApi>(StatusAwsNetworkFirewallContainerAssociationApi);
