import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated state of the safety lever. */
export const StatusUpdateSafetyLeverStateInput = {
  Disengaged: "disengaged",
  Engaged: "engaged",
} as const;
export type StatusUpdateSafetyLeverStateInput =
  | (typeof StatusUpdateSafetyLeverStateInput)[keyof typeof StatusUpdateSafetyLeverStateInput]
  | (string & {});

export const statusUpdateSafetyLeverStateInputSchema: EnumSchema<StatusUpdateSafetyLeverStateInput> =
  s.enumOf<StatusUpdateSafetyLeverStateInput>(StatusUpdateSafetyLeverStateInput);
