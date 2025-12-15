import { UserButton, useUser } from "@clerk/clerk-react"
import { useConvexAuth } from "convex/react"
import { Spinner } from "./Spinner"
import { useTheme } from "next-themes";

export function UserBadge() {
   const { isLoading } = useConvexAuth()
   const { user } = useUser()
   return (
      <div className="flex flex-row items-center gap-3 w-[180px]">
         {isLoading ? (
            <Spinner size="lg" />
         ) : (
            <UserButton />
         )}
         <p className="text-sm font-bold truncate">{user?.fullName}</p>
      </div>
   )
}
