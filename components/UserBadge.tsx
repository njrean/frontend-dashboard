import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from "@/components/ui/avatar"
import { UserButton } from "@clerk/clerk-react"
import { useConvexAuth } from "convex/react"
import { Spinner } from "./Spinner"

export function UserBadge() {
   const { isLoading } = useConvexAuth()

   return (
      <div className="flex flex-row items-center gap-3 w-[180px]">
         {/* <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
         </Avatar> */}
         {isLoading ? (
            <Spinner size="lg" />
         ) : (
            <UserButton />
         )}
         <p className="text-sm font-bold truncate">Natcha Janphiphatnawakit</p>
      </div>
   )
}
