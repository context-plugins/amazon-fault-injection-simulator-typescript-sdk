import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentReportS3Report = {
  /** The Amazon Resource Name (ARN) of the generated report. */
  arn?: string;
  /** The report type for the experiment report. */
  reportType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportS3ReportSchema: Schema<ExperimentReportS3Report> =
  s.object<ExperimentReportS3Report>(
    {
      arn: s.optional(s.string()),
      reportType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
