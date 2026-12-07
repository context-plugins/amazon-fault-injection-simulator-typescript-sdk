import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResolvedTarget = {
  /** The resource type of the target. */
  resourceType?: string;
  /** The name of the target. */
  targetName?: string;
  /** Information about the target. */
  targetInformation?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolvedTargetSchema: Schema<ResolvedTarget> = s.object<ResolvedTarget>(
  {
    resourceType: s.optional(s.string()),
    targetName: s.optional(s.string()),
    targetInformation: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
