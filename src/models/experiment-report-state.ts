import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentReportErrorSchema, type ExperimentReportError } from "./experiment-report-error.js";
import {
  statusExperimentReportStateSchema,
  type StatusExperimentReportState,
} from "./status-experiment-report-state.js";

export type ExperimentReportState = {
  /** The state of the experiment report generation. */
  status?: StatusExperimentReportState;
  /** The reason for the state of the experiment report generation. */
  reason?: string;
  error?: ExperimentReportError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportStateSchema: Schema<ExperimentReportState> = s.object<ExperimentReportState>(
  {
    status: s.optional(s.lazy(() => statusExperimentReportStateSchema)),
    reason: s.optional(s.string()),
    error: s.optional(s.lazy(() => experimentReportErrorSchema)),
  },
  { additionalProperties: s.json() },
);
