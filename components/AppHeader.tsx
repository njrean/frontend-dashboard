import { Flame } from "lucide-react"
import BreadcrumProject from "./BreadcrumProject"
import { ModeToggle } from "./ThemeModeToggle"

function AppHeader() {
   return (
      <div className='flex items-center justify-between p-4 h-[60px]'>
         <BreadcrumProject />
         <div className="flex items-center gap-2">
            <Flame />
            <p className="text-xl font-bold pr-2">Demon</p>
            <ModeToggle />
         </div>
      </div>
   )
}

export default AppHeader