import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateTargetFilter = {
  /** The attribute path for the filter. */
  path?: string;
  /** The attribute values for the filter. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateTargetFilterSchema: Schema<ExperimentTemplateTargetFilter> =
  s.object<ExperimentTemplateTargetFilter>(
    {
      path: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
