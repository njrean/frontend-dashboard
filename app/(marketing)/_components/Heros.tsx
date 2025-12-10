import Image from "next/image";
import { Zap, Snowflake, CloudSun } from "lucide-react";

function Heros() {
   return (
      <div className="flex flex-col items-center justify-center max-w-5xl">
         <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px]
         md:w-[400px] md:h-[400px]">
            <Image
               src="/heros_pic.png"
               fill
               className="object-contain dark:hidden"
               alt="imge"
            />

            <div className="opacity-0 dark:opacity-100 flex items-center justify-center gap-10 h-full">
               <Zap className="w-15 h-15 sm:w-20 sm:h-20 md:w-30 md:h-30" />
               <Snowflake className="w-15 h-15 sm:w-20 sm:h-20 md:w-30 md:h-30" />
               <CloudSun className="w-15 h-15 sm:w-20 sm:h-20 md:w-30 md:h-30" />
            </div>

         </div>
      </div>
   )
}

export default Heros