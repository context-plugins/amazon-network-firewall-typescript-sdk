import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Mask = {
  Fin: "FIN",
  Syn: "SYN",
  Rst: "RST",
  Psh: "PSH",
  Ack: "ACK",
  Urg: "URG",
  Ece: "ECE",
  Cwr: "CWR",
} as const;
export type Mask = (typeof Mask)[keyof typeof Mask] | (string & {});

export const maskSchema: EnumSchema<Mask> = s.enumOf<Mask>(Mask);
