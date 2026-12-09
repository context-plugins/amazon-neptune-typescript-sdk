import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModeVariantVcfqqe = {
  Basic: "basic",
  Detailed: "detailed",
} as const;
export type ModeVariantVcfqqe = (typeof ModeVariantVcfqqe)[keyof typeof ModeVariantVcfqqe] | (string & {});

export const modeVariantVcfqqeSchema: EnumSchema<ModeVariantVcfqqe> =
  s.enumOf<ModeVariantVcfqqe>(ModeVariantVcfqqe);
