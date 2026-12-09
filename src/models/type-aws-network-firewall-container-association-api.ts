import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of containers to monitor. You can't change the container type after creation. Valid
 * values: ECS - Amazon Elastic Container Service EKS - Amazon Elastic Kubernetes Service
 */
export const TypeAwsNetworkFirewallContainerAssociationApi = {
  Ecs: "ECS",
  Eks: "EKS",
} as const;
export type TypeAwsNetworkFirewallContainerAssociationApi =
  | (typeof TypeAwsNetworkFirewallContainerAssociationApi)[keyof typeof TypeAwsNetworkFirewallContainerAssociationApi]
  | (string & {});

export const typeAwsNetworkFirewallContainerAssociationApiSchema: EnumSchema<TypeAwsNetworkFirewallContainerAssociationApi> =
  s.enumOf<TypeAwsNetworkFirewallContainerAssociationApi>(TypeAwsNetworkFirewallContainerAssociationApi);
