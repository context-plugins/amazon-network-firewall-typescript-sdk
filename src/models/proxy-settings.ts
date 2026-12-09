import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerPropertySchema, type ListenerProperty } from "./listener-property.js";

export type ProxySettings = {
  /** Listener properties for HTTP and HTTPS traffic. */
  listenerProperties: ListenerProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxySettingsSchema: Schema<ProxySettings> = s.object<ProxySettings>(
  {
    listenerProperties: s.array(s.lazy(() => listenerPropertySchema)),
    _keysMap: {
      listenerProperties: "ListenerProperties",
    },
  },
  { additionalProperties: s.json() },
);
