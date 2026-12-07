import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateTargetInputFilterSchema,
  type ExperimentTemplateTargetInputFilter,
} from "./experiment-template-target-input-filter.js";

export type UpdateExperimentTemplateTargetInput = {
  /** The resource type. The resource type must be supported for the specified action. */
  resourceType: string;
  /** The Amazon Resource Names (ARNs) of the targets. */
  resourceArns?: string[];
  /** The tags for the target resources. */
  resourceTags?: Record<string, string>;
  /** The filters to apply to identify target resources using specific attributes. */
  filters?: ExperimentTemplateTargetInputFilter[];
  /** Scopes the identified resources to a specific count or percentage. */
  selectionMode: string;
  /** The resource type parameters. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExperimentTemplateTargetInputSchema: Schema<UpdateExperimentTemplateTargetInput> =
  s.object<UpdateExperimentTemplateTargetInput>(
    {
      resourceType: s.string(),
      resourceArns: s.optional(s.array(s.string())),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      filters: s.optional(s.array(s.lazy(() => experimentTemplateTargetInputFilterSchema))),
      selectionMode: s.string(),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
