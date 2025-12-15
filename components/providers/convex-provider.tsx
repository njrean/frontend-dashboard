"use client"

import { ReactNode } from "react";
import { ClerkProvider, useAuth } from "@clerk/clerk-react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { useTheme } from "next-themes";
import { dark } from "@clerk/themes";


const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export const ConvexClientProvider = ({
   children
}: {
   children: ReactNode;
}) => {
   const { theme, setTheme } = useTheme()
   return (
      <ClerkProvider
         publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}
         afterSignOutUrl="/"
         appearance={{
            baseTheme: theme === "dark" ? dark : undefined,
         }}
      >
         <ConvexProviderWithClerk
            useAuth={useAuth}
            client={convex}
         >
            {children}
         </ConvexProviderWithClerk>
      </ClerkProvider>
   )
}