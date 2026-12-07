import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateReportConfigurationDataSourcesInputSchema,
  type ExperimentTemplateReportConfigurationDataSourcesInput,
} from "./experiment-template-report-configuration-data-sources-input.js";
import {
  experimentTemplateReportConfigurationOutputsInputSchema,
  type ExperimentTemplateReportConfigurationOutputsInput,
} from "./experiment-template-report-configuration-outputs-input.js";

export type CreateExperimentTemplateReportConfigurationInput = {
  outputs?: ExperimentTemplateReportConfigurationOutputsInput;
  dataSources?: ExperimentTemplateReportConfigurationDataSourcesInput;
  /**
   * The duration before the experiment start time for the data sources to include in the report.
   */
  preExperimentDuration?: string;
  /** The duration after the experiment end time for the data sources to include in the report. */
  postExperimentDuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperimentTemplateReportConfigurationInputSchema: Schema<CreateExperimentTemplateReportConfigurationInput> =
  s.object<CreateExperimentTemplateReportConfigurationInput>(
    {
      outputs: s.optional(s.lazy(() => experimentTemplateReportConfigurationOutputsInputSchema)),
      dataSources: s.optional(s.lazy(() => experimentTemplateReportConfigurationDataSourcesInputSchema)),
      preExperimentDuration: s.optional(s.string()),
      postExperimentDuration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
