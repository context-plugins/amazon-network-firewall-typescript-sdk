import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The container type. Valid values: ECS - Amazon Elastic Container Service EKS - Amazon Elastic
 * Kubernetes Service
 */
export const TypeVariantHehysz = {
  Ecs: "ECS",
  Eks: "EKS",
} as const;
export type TypeVariantHehysz = (typeof TypeVariantHehysz)[keyof typeof TypeVariantHehysz] | (string & {});

export const typeVariantHehyszSchema: EnumSchema<TypeVariantHehysz> =
  s.enumOf<TypeVariantHehysz>(TypeVariantHehysz);
