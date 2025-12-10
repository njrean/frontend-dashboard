import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils";

import { Flame } from "lucide-react";

const poppins = Poppins({
   subsets: ["latin"],
   weight: ["400", "600"]
})

function Logo() {
   return (
      <div className="hidden sm:flex items-center gap-x-2">
         <Flame />
         <p className={cn("font-bold", poppins.className)}>
            Demon</p>
      </div>
   )
}

export default Logo