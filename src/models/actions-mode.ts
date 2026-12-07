import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The actions mode of the experiment that is set from the StartExperiment API command. */
export const ActionsMode = {
  SkipAll: "skip-all",
  RunAll: "run-all",
} as const;
export type ActionsMode = (typeof ActionsMode)[keyof typeof ActionsMode] | (string & {});

export const actionsModeSchema: EnumSchema<ActionsMode> = s.enumOf<ActionsMode>(ActionsMode);
