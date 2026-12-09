import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selection of HTTP or HTTPS traffic. */
export const TypeListenerProperty = {
  Http: "HTTP",
  Https: "HTTPS",
} as const;
export type TypeListenerProperty =
  | (typeof TypeListenerProperty)[keyof typeof TypeListenerProperty]
  | (string & {});

export const typeListenerPropertySchema: EnumSchema<TypeListenerProperty> =
  s.enumOf<TypeListenerProperty>(TypeListenerProperty);
