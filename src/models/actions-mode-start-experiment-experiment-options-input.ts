import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the actions mode for experiment options. */
export const ActionsModeStartExperimentExperimentOptionsInput = {
  SkipAll: "skip-all",
  RunAll: "run-all",
} as const;
export type ActionsModeStartExperimentExperimentOptionsInput =
  | (typeof ActionsModeStartExperimentExperimentOptionsInput)[keyof typeof ActionsModeStartExperimentExperimentOptionsInput]
  | (string & {});

export const actionsModeStartExperimentExperimentOptionsInputSchema: EnumSchema<ActionsModeStartExperimentExperimentOptionsInput> =
  s.enumOf<ActionsModeStartExperimentExperimentOptionsInput>(
    ActionsModeStartExperimentExperimentOptionsInput,
  );
