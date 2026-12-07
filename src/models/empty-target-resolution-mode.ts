import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the empty target resolution mode for experiment options. */
export const EmptyTargetResolutionMode = {
  Fail: "fail",
  Skip: "skip",
} as const;
export type EmptyTargetResolutionMode =
  | (typeof EmptyTargetResolutionMode)[keyof typeof EmptyTargetResolutionMode]
  | (string & {});

export const emptyTargetResolutionModeSchema: EnumSchema<EmptyTargetResolutionMode> =
  s.enumOf<EmptyTargetResolutionMode>(EmptyTargetResolutionMode);
