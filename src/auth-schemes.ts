import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly sigv4: AuthScheme;
  readonly sigv4NeptuneGraph: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    sigv4: apiKeyHeaderAuth("sigv4", {
      name: "Authorization",
      secret: options.sigv4 ?? environmentVariable("AMAZON_NEPTUNE_SIGV4"),
    }),
    sigv4NeptuneGraph: apiKeyHeaderAuth("sigv4NeptuneGraph", {
      name: "Authorization",
      secret: options.sigv4NeptuneGraph ?? environmentVariable("AMAZON_NEPTUNE_SIGV4_NEPTUNE_GRAPH"),
    }),
  };
}
