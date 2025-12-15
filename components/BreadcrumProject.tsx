"use client"

import { useState } from "react"
import { Slash, ChevronDown } from "lucide-react"
import {
   Breadcrumb,
   BreadcrumbItem,
   BreadcrumbLink,
   BreadcrumbList,
   BreadcrumbPage,
   BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


function BreadcrumProject() {

   const projectNameList = ["My Project", "IoT Tracking"]
   const [projectName, setProjecName] = useState<string>(projectNameList[0])

   return (
      <Breadcrumb>
         <BreadcrumbList>

            <BreadcrumbItem>
               <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator >
               <Slash />
            </BreadcrumbSeparator>

            <BreadcrumbItem>
               Workspace
            </BreadcrumbItem>

            <BreadcrumbSeparator >
               <Slash />
            </BreadcrumbSeparator>

            <BreadcrumbItem>
               <BreadcrumbPage>
                  <DropdownMenu>
                     <DropdownMenuTrigger className="flex items-center gap-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5">
                        {projectName}
                        <ChevronDown />
                     </DropdownMenuTrigger>
                     <DropdownMenuContent align="start">
                        {projectNameList.map((projectName) => (
                           <DropdownMenuItem
                              key={projectName}
                              onSelect={() => setProjecName(projectName)}
                           >
                              {projectName}
                           </DropdownMenuItem>
                        ))}
                     </DropdownMenuContent>
                  </DropdownMenu>
               </BreadcrumbPage>
            </BreadcrumbItem>

         </BreadcrumbList>
      </Breadcrumb>
   )
}

export default BreadcrumProject