import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInputSchema,
  type EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput,
} from "./empty-target-resolution-mode-update-experiment-template-experiment-options-input.js";

export type UpdateExperimentTemplateExperimentOptionsInput = {
  /** The empty target resolution mode of the experiment template. */
  emptyTargetResolutionMode?: EmptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExperimentTemplateExperimentOptionsInputSchema: Schema<UpdateExperimentTemplateExperimentOptionsInput> =
  s.object<UpdateExperimentTemplateExperimentOptionsInput>(
    {
      emptyTargetResolutionMode: s.optional(
        s.lazy(() => emptyTargetResolutionModeUpdateExperimentTemplateExperimentOptionsInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
