import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateTargetFilterSchema,
  type ExperimentTemplateTargetFilter,
} from "./experiment-template-target-filter.js";

export type ExperimentTemplateTarget = {
  /** The resource type. */
  resourceType?: string;
  /** The Amazon Resource Names (ARNs) of the targets. */
  resourceArns?: string[];
  /** The tags for the target resources. */
  resourceTags?: Record<string, string>;
  /** The filters to apply to identify target resources using specific attributes. */
  filters?: ExperimentTemplateTargetFilter[];
  /** Scopes the identified resources to a specific count or percentage. */
  selectionMode?: string;
  /** The resource type parameters. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateTargetSchema: Schema<ExperimentTemplateTarget> =
  s.object<ExperimentTemplateTarget>(
    {
      resourceType: s.optional(s.string()),
      resourceArns: s.optional(s.array(s.string())),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      filters: s.optional(s.array(s.lazy(() => experimentTemplateTargetFilterSchema))),
      selectionMode: s.optional(s.string()),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
