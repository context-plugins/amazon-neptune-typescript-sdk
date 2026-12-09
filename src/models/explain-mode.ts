import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The openCypher explain mode. Can be one of: static, dynamic, or details. */
export const ExplainMode = {
  Static: "static",
  Dynamic: "dynamic",
  Details: "details",
} as const;
export type ExplainMode = (typeof ExplainMode)[keyof typeof ExplainMode] | (string & {});

export const explainModeSchema: EnumSchema<ExplainMode> = s.enumOf<ExplainMode>(ExplainMode);
