import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetAccountConfigurationSchema,
  type TargetAccountConfiguration,
} from "./target-account-configuration.js";

export type DeleteTargetAccountConfigurationResponse = {
  targetAccountConfiguration?: TargetAccountConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTargetAccountConfigurationResponseSchema: Schema<DeleteTargetAccountConfigurationResponse> =
  s.object<DeleteTargetAccountConfigurationResponse>(
    {
      targetAccountConfiguration: s.optional(s.lazy(() => targetAccountConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
