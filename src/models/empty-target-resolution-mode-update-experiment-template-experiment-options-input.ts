import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The empty target resolution mode of the experiment template. */
export const EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput = {
  Fail: "fail",
  Skip: "skip",
} as const;
export type EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput =
  | (typeof EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput)[keyof typeof EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput]
  | (string & {});

export const emptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInputSchema: EnumSchema<EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput> =
  s.enumOf<EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput>(
    EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput,
  );
