import { createAuthClient } from "better-auth/react";
import { organizationClient } from "better-auth/client/plugins";
import { authApiBaseUrl } from "@/constants/auth";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? authApiBaseUrl,
  plugins: [organizationClient()],
  sessionOptions: {
    refetchOnWindowFocus: false,
  },
});
