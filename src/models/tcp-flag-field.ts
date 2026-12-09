import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flagSchema, type Flag } from "./flag.js";
import { maskSchema, type Mask } from "./mask.js";

export type TcpFlagField = {
  /**
   * Used in conjunction with the Masks setting to define the flags that must be set and flags that
   * must not be set in order for the packet to match. This setting can only specify values that are
   * also specified in the Masks setting. For the flags that are specified in the masks setting, the
   * following must be true for the packet to match: The ones that are set in this flags setting
   * must be set in the packet. The ones that are not set in this flags setting must also not be set
   * in the packet.
   */
  flags: Flag[];
  /**
   * The set of flags to consider in the inspection. To inspect all flags in the valid values list,
   * leave this with no setting.
   */
  masks?: Mask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tcpFlagFieldSchema: Schema<TcpFlagField> = s.object<TcpFlagField>(
  {
    flags: s.array(s.lazy(() => flagSchema)),
    masks: s.optional(s.array(s.lazy(() => maskSchema))),
    _keysMap: {
      flags: "Flags",
      masks: "Masks",
    },
  },
  { additionalProperties: s.json() },
);
