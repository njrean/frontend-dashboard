"use client"

import { BotIcon, ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Slider } from "./ui/slider"
import { Label } from "./ui/label"
import { useState } from "react"


export function CopilotSetting() {

   const [temperature, setTemperature] = useState(0);
   const minTemperature = 0;
   const maxTemperature = 5;

   return (
      <ButtonGroup>
         <Button variant="outline">
            <BotIcon /> Copilot
         </Button>
         <Popover>
            <PopoverTrigger asChild>
               <Button variant="outline" size="icon" aria-label="Open Popover">
                  <ChevronDownIcon />
               </Button>
            </PopoverTrigger>

            <PopoverContent align="end" className='w-80'>
               <div className='space-y-3'>
                  <div className='flex items-center justify-between gap-2'>
                     <Label className='leading-5'>Temperature</Label>
                     <output className='text-sm font-medium tabular-nums'>{temperature}</output>
                  </div>
                  <div className='flex items-center gap-2'>
                     {minTemperature}
                     <Slider value={[temperature]} onValueChange={(v) => { setTemperature(v[0]) }} aria-label='Volume slider'
                        step={0.1}
                        min={minTemperature}
                        max={maxTemperature} />
                     {maxTemperature}
                  </div>
               </div>
            </PopoverContent>
         </Popover>
      </ButtonGroup>
   )
}
