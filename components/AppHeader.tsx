import { Flame } from "lucide-react"
import BreadcrumProject from "./BreadcrumProject"

function AppHeader() {
   return (
      <div className='flex items-center justify-between p-4 h-[60px]'>
         <BreadcrumProject />
         <div className="flex gap-2">
            <Flame />
            <p className="text-xl font-bold">Demon</p>
         </div>
      </div>
   )
}

export default AppHeader