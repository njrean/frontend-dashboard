"use client"

import Link from "next/link";
import { ModeToggle } from "@/components/ThemeModeToggle";
import Logo from "./Logo";
import { SignInButton, UserButton } from "@clerk/clerk-react";
import { useConvexAuth } from "convex/react";
import { useScrollTop } from "@/hooks/use-scroll-top"
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/Spinner";

function Navbar() {
   const { isAuthenticated, isLoading } = useConvexAuth()
   const scrolled = useScrollTop();

   return (
      <div className={cn("z-50 bg-background dark:bg-[#1F1F1F] fixed top-0 flex items-center w-full p-6",
         scrolled && "border-b shadow-sm"
      )}>
         <Logo />
         <div className="sm:ml-auto sm:justify-end justify-between items-center w-full flex gap-x-2 font-semibold">
            {isLoading && (
               <Spinner />
            )}
            {!isAuthenticated && !isLoading && (
               <>
                  <SignInButton mode="modal">
                     <Button variant="ghost" size="sm">
                        Log in
                     </Button>
                  </SignInButton>
                  {/* <SignInButton mode="modal">
                     <Button variant="default" size="sm">
                        Get Demon free
                     </Button>
                  </SignInButton> */}
               </>
            )}
            {isAuthenticated && !isLoading && (
               <>
                  <Button variant="ghost" size="sm" asChild>
                     <Link href="/workspace">
                        Workspace
                     </Link>
                  </Button>
                  <UserButton
                  />
               </>
            )}
            <ModeToggle />
         </div>
      </div>
   )
}

export default Navbar