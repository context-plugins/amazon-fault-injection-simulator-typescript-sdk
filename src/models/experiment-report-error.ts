import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentReportError = {
  /** The error code for the failed experiment report generation. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportErrorSchema: Schema<ExperimentReportError> = s.object<ExperimentReportError>(
  {
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
