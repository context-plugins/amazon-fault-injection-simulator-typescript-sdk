import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateTargetInputFilter = {
  /** The attribute path for the filter. */
  path: string;
  /** The attribute values for the filter. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateTargetInputFilterSchema: Schema<ExperimentTemplateTargetInputFilter> =
  s.object<ExperimentTemplateTargetInputFilter>(
    {
      path: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
