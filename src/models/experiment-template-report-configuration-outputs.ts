import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportConfigurationS3OutputSchema,
  type ReportConfigurationS3Output,
} from "./report-configuration-s3-output.js";

export type ExperimentTemplateReportConfigurationOutputs = {
  s3Configuration?: ReportConfigurationS3Output;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationOutputsSchema: Schema<ExperimentTemplateReportConfigurationOutputs> =
  s.object<ExperimentTemplateReportConfigurationOutputs>(
    {
      s3Configuration: s.optional(s.lazy(() => reportConfigurationS3OutputSchema)),
    },
    { additionalProperties: s.json() },
  );
