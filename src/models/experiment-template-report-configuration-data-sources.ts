import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateReportConfigurationCloudWatchDashboardSchema,
  type ExperimentTemplateReportConfigurationCloudWatchDashboard,
} from "./experiment-template-report-configuration-cloud-watch-dashboard.js";

export type ExperimentTemplateReportConfigurationDataSources = {
  /** The CloudWatch dashboards to include as data sources in the experiment report. */
  cloudWatchDashboards?: ExperimentTemplateReportConfigurationCloudWatchDashboard[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateReportConfigurationDataSourcesSchema: Schema<ExperimentTemplateReportConfigurationDataSources> =
  s.object<ExperimentTemplateReportConfigurationDataSources>(
    {
      cloudWatchDashboards: s.optional(
        s.array(s.lazy(() => experimentTemplateReportConfigurationCloudWatchDashboardSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
