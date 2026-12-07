import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentReportS3ReportSchema,
  type ExperimentReportS3Report,
} from "./experiment-report-s3-report.js";
import { experimentReportStateSchema, type ExperimentReportState } from "./experiment-report-state.js";

export type ExperimentReport = {
  state?: ExperimentReportState;
  /** The S3 destination of the experiment report. */
  s3Reports?: ExperimentReportS3Report[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportSchema: Schema<ExperimentReport> = s.object<ExperimentReport>(
  {
    state: s.optional(s.lazy(() => experimentReportStateSchema)),
    s3Reports: s.optional(s.array(s.lazy(() => experimentReportS3ReportSchema))),
  },
  { additionalProperties: s.json() },
);
