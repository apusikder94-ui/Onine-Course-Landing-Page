import React from 'react'
import { Button } from './ui/button'

const Footer = () => {
  return (
    <div className='bg-blue-500 py-10'>
      
      <div className="max-w-5xl mx-auto px-6 md:px-8 text-center space-y-6">
        
        {/* Title */}
        <h3 className='text-2xl md:text-4xl font-bold text-white'>
          Have Questions? Get in Touch
        </h3>

        {/* Subtitle */}
        <p className='text-white/80 max-w-xl mx-auto'>
          Ask anything about our courses. We are here to help you anytime.
        </p>

        {/* Input + Button */}
        <div className='flex items-center  bg-white rounded-2xl overflow-hidden max-w-xl mx-auto relative'>
          
          <input
            className='flex-1 px-6 py-3 outline-none'
            type="text"
            placeholder='Enter your question...'
          />

          <Button className=' px-6 absolute right-0 rounded-2xl mr-3'>
            Send
          </Button>

        </div>

      </div>

      {/* Real Footer Bottom */}
      <div className='mt-16 text-center text-white/70 text-sm'>
        © 2026 Wissen. All rights reserved.
      </div>

    </div>
  )
}

export default Footer