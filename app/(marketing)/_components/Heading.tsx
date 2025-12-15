"use client";

import { ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConvexAuth } from "convex/react";
import { Spinner } from "@/components/Spinner";
import Link from "next/link";
import { SignInButton } from "@clerk/clerk-react";


function Heading() {
   const { isAuthenticated, isLoading } = useConvexAuth()
   return (
      <div className="max-w-3xl space-y-4">
         <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold">
            Start your idea now...
            {/* <span>
               <Flame />
            </span> */}
            <span className="underline">Demon</span>
         </h1>
         <h3 className="text-base sm:text-lg md:text-xl font-medium">
            This web application create workspace and dashboard.<br />
            My own personal project
         </h3>
         {isLoading && (
            <div className="w-full flex items-center justify-center">
               <Spinner size="lg" />
            </div>
         )}
         {isAuthenticated && !isLoading && (
            <Button asChild>
               <Link href="/workspace">
                  Let's Start
                  <ArrowRight />
               </Link>
            </Button>
         )}
         {!isAuthenticated && !isLoading && (
            <SignInButton mode="modal">
               <Button>
                  Get Demon free
                  <ArrowRight />
               </Button>
            </SignInButton>
         )}
      </div>
   )
}

export default Heading