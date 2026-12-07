import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportConfigurationCloudWatchDashboardInputSchema,
  type ReportConfigurationCloudWatchDashboardInput,
} from "./report-configuration-cloud-watch-dashboard-input.js";

export type ExperimentTemplateReportConfigurationDataSourcesInput = {
  /** The CloudWatch dashboards to include as data sources in the experiment report. */
  cloudWatchDashboards?: ReportConfigurationCloudWatchDashboardInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationDataSourcesInputSchema: Schema<ExperimentTemplateReportConfigurationDataSourcesInput> =
  s.object<ExperimentTemplateReportConfigurationDataSourcesInput>(
    {
      cloudWatchDashboards: s.optional(
        s.array(s.lazy(() => reportConfigurationCloudWatchDashboardInputSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
