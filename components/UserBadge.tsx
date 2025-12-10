import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from "@/components/ui/avatar"

export function UserBadge() {
   return (
      <div className="flex flex-row items-center gap-3 w-[180px]">
         <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
         </Avatar>
         <p className="text-sm font-bold truncate">Natcha Janphiphatnawakit</p>
      </div>
   )
}
