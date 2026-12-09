import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Flag = {
  Fin: "FIN",
  Syn: "SYN",
  Rst: "RST",
  Psh: "PSH",
  Ack: "ACK",
  Urg: "URG",
  Ece: "ECE",
  Cwr: "CWR",
} as const;
export type Flag = (typeof Flag)[keyof typeof Flag] | (string & {});

export const flagSchema: EnumSchema<Flag> = s.enumOf<Flag>(Flag);
