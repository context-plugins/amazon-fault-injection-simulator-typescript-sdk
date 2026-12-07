import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The empty target resolution mode for an experiment. */
export const EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi = {
  Fail: "fail",
  Skip: "skip",
} as const;
export type EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi =
  | (typeof EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi)[keyof typeof EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi]
  | (string & {});

export const emptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApiSchema: EnumSchema<EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi> =
  s.enumOf<EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi>(
    EmptyTargetResolutionModeAwsFaultInjectionSimulatorExperimentsApi,
  );
