import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerAttribute = {
  /**
   * The attribute key to filter on. For Amazon EKS, specify namespace to filter by namespace, or
   * specify a Kubernetes label key. For Amazon ECS, specify a container instance attribute name.
   * Keys don't support wildcards. Valid characters are letters, numbers, spaces, hyphens (-),
   * underscores (_), periods (.), forward slashes (/), and colons (:).
   */
  key: string;
  /**
   * The attribute value to match. You can specify an exact value, such as payments-api, or a
   * wildcard pattern, such as payments-*. Valid characters are letters, numbers, spaces, hyphens
   * (-), underscores (_), periods (.), forward slashes (/), colons (:), asterisks (*), and
   * backslashes (\). Network Firewall evaluates the value using the following rules: An asterisk
   * (*) matches zero or more characters. For example, payments-* matches payments-, payments-api,
   * and payments-api-v2, and *-prod matches web-prod. The pattern must match the entire value. For
   * example, payments-* doesn't match my-payments-api
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerAttributeSchema: Schema<ContainerAttribute> = s.object<ContainerAttribute>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
