import { createAuthClient } from "better-auth/client";
import type { auth } from "../server/utils/auth";
import {
  inferAdditionalFields,
  emailOTPClient,
} from "better-auth/client/plugins";
import { useRuntimeConfig } from "nuxt/app";

let authClientInstance: ReturnType<typeof createAuthClient>;
export const useAuth = () => {
  if (!authClientInstance) {
    const config = useRuntimeConfig();

    authClientInstance = createAuthClient({
      baseURL: config.public.betterAuthUrl,
      plugins: [inferAdditionalFields<typeof auth>(), emailOTPClient()],
    });
  }
  return authClientInstance;
};
