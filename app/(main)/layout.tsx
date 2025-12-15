"use client"

import WorkspaceSidebar from "@/app/(main)/_components/WorkspaceSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppHeader from "@/components/AppHeader";
import { useConvexAuth } from "convex/react";
import { Spinner } from "@/components/Spinner";
import { redirect } from "next/navigation";

const MainLayout = ({
   children
}: {
   children: React.ReactNode;
}) => {

   const { isAuthenticated, isLoading } = useConvexAuth();

   if (isLoading) {
      return (
         <div className="h-dvh flex items-center justify-center">
            <Spinner size="lg" />
         </div>
      );
   }

   if (!isAuthenticated) {
      return redirect("/");
   }

   return (

      <SidebarProvider>
         <WorkspaceSidebar />
         <main className="w-full h-full">
            <AppHeader />
            {children}
         </main>
      </SidebarProvider>
   );
}

export default MainLayout;