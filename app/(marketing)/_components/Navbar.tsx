"use client"

import { ModeToggle } from "@/components/ThemeModeToggle";
import Logo from "./Logo";
import { useScrollTop } from "@/hooks/use-scroll-top"
import { cn } from "@/lib/utils";

function Navbar() {
   const scrolled = useScrollTop();

   return (
      <div className={cn("z-50 bg-background dark:bg-[#1F1F1F] fixed top-0 flex items-center w-full p-6",
         scrolled && "border-b shadow-sm"
      )}>
         <Logo />
         <div className="sm:ml-auto sm:justify-end justify-between items-center w-full flex gap-x-2 font-semibold">
            <ModeToggle />
         </div>
      </div>
   )
}

export default Navbar