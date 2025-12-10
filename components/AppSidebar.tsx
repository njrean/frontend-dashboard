"use client"
import { Settings } from "lucide-react"
import { Button } from "./ui/button"
import {
   Sidebar,
   SidebarContent,
   SidebarFooter,
   SidebarGroup,
   SidebarHeader,
   SidebarTrigger,
   useSidebar
} from "@/components/ui/sidebar"


import { UserBadge } from "./UserBadge"

function AppSidebar() {
   const {
      state,
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
   } = useSidebar()


   return (


      <Sidebar collapsible="icon">
         <SidebarHeader>
            <div className="flex justify-between">
               {open && (
                  <UserBadge />
               )}
               <SidebarTrigger />
            </div>
         </SidebarHeader>
         <SidebarContent>
            <SidebarGroup />
            <SidebarGroup />
         </SidebarContent>

         <SidebarFooter>
            {open ? (
               <Button
                  variant="ghost"
                  className="flex items-center justify-start">
                  <Settings />
                  Settings
               </Button>

            ) : (
               <Button
                  variant="ghost">
                  <Settings />
               </Button>
            )}
         </SidebarFooter>

      </Sidebar>

   )
}

export default AppSidebar