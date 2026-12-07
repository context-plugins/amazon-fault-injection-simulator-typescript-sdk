import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateReportConfigurationDataSourcesSchema,
  type ExperimentTemplateReportConfigurationDataSources,
} from "./experiment-template-report-configuration-data-sources.js";
import {
  experimentTemplateReportConfigurationOutputsSchema,
  type ExperimentTemplateReportConfigurationOutputs,
} from "./experiment-template-report-configuration-outputs.js";

export type ExperimentTemplateReportConfiguration = {
  outputs?: ExperimentTemplateReportConfigurationOutputs;
  dataSources?: ExperimentTemplateReportConfigurationDataSources;
  /**
   * The duration before the experiment start time for the data sources to include in the report.
   */
  preExperimentDuration?: string;
  /** The duration after the experiment end time for the data sources to include in the report. */
  postExperimentDuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationSchema: Schema<ExperimentTemplateReportConfiguration> =
  s.object<ExperimentTemplateReportConfiguration>(
    {
      outputs: s.optional(s.lazy(() => experimentTemplateReportConfigurationOutputsSchema)),
      dataSources: s.optional(s.lazy(() => experimentTemplateReportConfigurationDataSourcesSchema)),
      preExperimentDuration: s.optional(s.string()),
      postExperimentDuration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
