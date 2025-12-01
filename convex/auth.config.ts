import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://enjoyed-monkey-53.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
