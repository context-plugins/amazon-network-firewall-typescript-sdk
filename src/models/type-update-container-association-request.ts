import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The container type. This value must match the existing type and can't be changed. Valid values:
 * ECS - Amazon Elastic Container Service EKS - Amazon Elastic Kubernetes Service
 */
export const TypeUpdateContainerAssociationRequest = {
  Ecs: "ECS",
  Eks: "EKS",
} as const;
export type TypeUpdateContainerAssociationRequest =
  | (typeof TypeUpdateContainerAssociationRequest)[keyof typeof TypeUpdateContainerAssociationRequest]
  | (string & {});

export const typeUpdateContainerAssociationRequestSchema: EnumSchema<TypeUpdateContainerAssociationRequest> =
  s.enumOf<TypeUpdateContainerAssociationRequest>(TypeUpdateContainerAssociationRequest);
