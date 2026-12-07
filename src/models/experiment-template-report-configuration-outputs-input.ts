import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportConfigurationS3OutputInputSchema,
  type ReportConfigurationS3OutputInput,
} from "./report-configuration-s3-output-input.js";

export type ExperimentTemplateReportConfigurationOutputsInput = {
  s3Configuration?: ReportConfigurationS3OutputInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationOutputsInputSchema: Schema<ExperimentTemplateReportConfigurationOutputsInput> =
  s.object<ExperimentTemplateReportConfigurationOutputsInput>(
    {
      s3Configuration: s.optional(s.lazy(() => reportConfigurationS3OutputInputSchema)),
    },
    { additionalProperties: s.json() },
  );
