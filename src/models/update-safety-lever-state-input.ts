import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateSafetyLeverStateInputSchema,
  type StatusUpdateSafetyLeverStateInput,
} from "./status-update-safety-lever-state-input.js";

export type UpdateSafetyLeverStateInput = {
  /** The updated state of the safety lever. */
  status: StatusUpdateSafetyLeverStateInput;
  /** The reason for updating the state of the safety lever. */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSafetyLeverStateInputSchema: Schema<UpdateSafetyLeverStateInput> =
  s.object<UpdateSafetyLeverStateInput>(
    {
      status: statusUpdateSafetyLeverStateInputSchema,
      reason: s.string(),
    },
    { additionalProperties: s.json() },
  );
