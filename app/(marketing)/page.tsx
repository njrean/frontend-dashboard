import React from 'react'
import Heading from './_components/Heading'
import Heros from './_components/Heros'
import Footer from './_components/Footer'

function MarketingPage() {
   return (
      <div className='min-h-full flex flex-col'>
         <div className='flex flex-col items-center justify-center md:justify-start
            text-center gap-y-8 flex-1 px-6 py-10'>
            <Heading />
            <Heros />
         </div>
         <div>
            <Footer />
         </div>
      </div>
   )
}

export default MarketingPage