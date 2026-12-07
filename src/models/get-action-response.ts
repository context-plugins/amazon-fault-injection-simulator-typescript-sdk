import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type GetActionResponse = {
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActionResponseSchema: Schema<GetActionResponse> = s.object<GetActionResponse>(
  {
    action: s.optional(s.lazy(() => actionSchema)),
  },
  { additionalProperties: s.json() },
);
