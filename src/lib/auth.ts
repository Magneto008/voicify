import { betterAuth as createBetterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { headers as nextHeaders } from "next/headers";
import { nextCookies } from "better-auth/next-js";
import { organization } from "better-auth/plugins";
import { prisma } from "./db";

export const betterAuth = createBetterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [nextCookies(), organization()],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
});

export async function auth(request?: Request | Headers) {
  const headers = request instanceof Request ? request.headers : request;
  const session = await betterAuth.api.getSession({
    headers: headers ?? (await nextHeaders()),
  });

  return {
    session,
    user: session?.user ?? null,
    userId: session?.user.id ?? null,
    orgId: session?.session.activeOrganizationId ?? null,
  };
}
