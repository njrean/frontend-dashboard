"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";


function Heading() {
   return (
      <div className="max-w-3xl space-y-4">
         <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold">
            Start your idea now... <span className="underline">Demon</span>
         </h1>
         <h3 className="text-base sm:text-lg md:text-xl font-medium">
            This web application create workspace and dashboard.<br />
            My own personal project
         </h3>
         <Button>
            Let's Start
            <ArrowRight />
         </Button>
      </div>
   )
}

export default Heading