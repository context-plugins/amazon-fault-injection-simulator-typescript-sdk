import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentTemplateSchema, type ExperimentTemplate } from "./experiment-template.js";

export type UpdateExperimentTemplateResponse = {
  experimentTemplate?: ExperimentTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExperimentTemplateResponseSchema: Schema<UpdateExperimentTemplateResponse> =
  s.object<UpdateExperimentTemplateResponse>(
    {
      experimentTemplate: s.optional(s.lazy(() => experimentTemplateSchema)),
    },
    { additionalProperties: s.json() },
  );
