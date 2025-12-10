import React from 'react'
import Logo from './Logo'
import { Button } from '@/components/ui/button'

function Footer() {
   return (
      <div className='flex items-center w-full p-6 bg-background dark:bg-[#1F1F1F] z-50'>
         <Logo />
         <div className='md:ml-auto w-dvw flex justify-between items-center gap-x-2 sm:justify-end text-muted-foreground'>
            <Button variant="ghost" size="sm">
               Privacy Policy
            </Button>
            <Button variant="ghost" size="sm">
               Terms & Conditions
            </Button>
         </div>
      </div>
   )
}

export default Footer