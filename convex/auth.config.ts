import { AuthConfig } from "convex/server";

export default {
   providers: [
      {
         domain: "https://bright-cobra-47.clerk.accounts.dev",
         applicationID: "convex"
      }
   ]
} satisfies AuthConfig;