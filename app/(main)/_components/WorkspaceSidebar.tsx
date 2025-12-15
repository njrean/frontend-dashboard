"use client"
import { Settings } from "lucide-react"
import { Button } from "../../../components/ui/button"
import {
   Sidebar,
   SidebarContent,
   SidebarFooter,
   SidebarGroup,
   SidebarHeader,
   SidebarTrigger,
   useSidebar
} from "@/components/ui/sidebar"


import { UserBadge } from "../../../components/UserBadge"
import SettingDialog from "./SettingDialog"

function WorkspaceSidebar() {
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
            <SettingDialog open={open} />
         </SidebarFooter>

      </Sidebar>

   )
}

export default WorkspaceSidebar