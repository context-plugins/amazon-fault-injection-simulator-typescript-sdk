import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionParameter = {
  /** The parameter description. */
  description?: string;
  /** Indicates whether the parameter is required. */
  required?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionParameterSchema: Schema<ActionParameter> = s.object<ActionParameter>(
  {
    description: s.optional(s.string()),
    required: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
