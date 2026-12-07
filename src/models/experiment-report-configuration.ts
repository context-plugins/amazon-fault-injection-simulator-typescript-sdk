import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentReportConfigurationDataSourcesSchema,
  type ExperimentReportConfigurationDataSources,
} from "./experiment-report-configuration-data-sources.js";
import {
  experimentReportConfigurationOutputsSchema,
  type ExperimentReportConfigurationOutputs,
} from "./experiment-report-configuration-outputs.js";

export type ExperimentReportConfiguration = {
  outputs?: ExperimentReportConfigurationOutputs;
  dataSources?: ExperimentReportConfigurationDataSources;
  /**
   * The duration before the experiment start time for the data sources to include in the report.
   */
  preExperimentDuration?: string;
  /** The duration after the experiment end time for the data sources to include in the report. */
  postExperimentDuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentReportConfigurationSchema: Schema<ExperimentReportConfiguration> =
  s.object<ExperimentReportConfiguration>(
    {
      outputs: s.optional(s.lazy(() => experimentReportConfigurationOutputsSchema)),
      dataSources: s.optional(s.lazy(() => experimentReportConfigurationDataSourcesSchema)),
      preExperimentDuration: s.optional(s.string()),
      postExperimentDuration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
