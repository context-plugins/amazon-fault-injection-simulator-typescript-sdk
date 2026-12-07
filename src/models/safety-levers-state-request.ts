import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateSafetyLeverStateInputSchema,
  type UpdateSafetyLeverStateInput,
} from "./update-safety-lever-state-input.js";

export type SafetyLeversStateRequest = {
  state: UpdateSafetyLeverStateInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const safetyLeversStateRequestSchema: Schema<SafetyLeversStateRequest> =
  s.object<SafetyLeversStateRequest>(
    {
      state: updateSafetyLeverStateInputSchema,
    },
    { additionalProperties: s.json() },
  );
