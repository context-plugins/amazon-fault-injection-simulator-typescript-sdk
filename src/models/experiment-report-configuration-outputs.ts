import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentReportConfigurationOutputsS3ConfigurationSchema,
  type ExperimentReportConfigurationOutputsS3Configuration,
} from "./experiment-report-configuration-outputs-s3-configuration.js";

export type ExperimentReportConfigurationOutputs = {
  s3Configuration?: ExperimentReportConfigurationOutputsS3Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportConfigurationOutputsSchema: Schema<ExperimentReportConfigurationOutputs> =
  s.object<ExperimentReportConfigurationOutputs>(
    {
      s3Configuration: s.optional(s.lazy(() => experimentReportConfigurationOutputsS3ConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
