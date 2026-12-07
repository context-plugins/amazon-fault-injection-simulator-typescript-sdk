import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The empty target resolution mode for an experiment template. */
export const EmptyTargetResolutionModeExperimentTemplateExperimentOptions = {
  Fail: "fail",
  Skip: "skip",
} as const;
export type EmptyTargetResolutionModeExperimentTemplateExperimentOptions =
  | (typeof EmptyTargetResolutionModeExperimentTemplateExperimentOptions)[keyof typeof EmptyTargetResolutionModeExperimentTemplateExperimentOptions]
  | (string & {});

export const emptyTargetResolutionModeExperimentTemplateExperimentOptionsSchema: EnumSchema<EmptyTargetResolutionModeExperimentTemplateExperimentOptions> =
  s.enumOf<EmptyTargetResolutionModeExperimentTemplateExperimentOptions>(
    EmptyTargetResolutionModeExperimentTemplateExperimentOptions,
  );
