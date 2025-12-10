"use client"

import AppSidebar from "@/components/AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppHeader from "@/components/AppHeader";

const MainLayout = ({
   children
}: {
   children: React.ReactNode;
}) => {
   return (

      <SidebarProvider>
         <AppSidebar />
         <main className="w-full h-full">
            <AppHeader />
            {children}
         </main>
      </SidebarProvider>
   );
}

export default MainLayout;