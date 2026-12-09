import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeListenerPropertySchema, type TypeListenerProperty } from "./type-listener-property.js";

export type ListenerPropertyRequest = {
  /** Port for processing traffic. */
  port: number;
  /** Selection of HTTP or HTTPS traffic. */
  type: TypeListenerProperty;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listenerPropertyRequestSchema: Schema<ListenerPropertyRequest> =
  s.object<ListenerPropertyRequest>(
    {
      port: s.int(),
      type: typeListenerPropertySchema,
      _keysMap: {
        port: "Port",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
