import React from 'react'
import { FOOTER_DATA } from '../../utils/helper'

const Footer = () => {
  return (
    <footer className='px-2.5 sm:pt-22.5 pt-15 pb-7.5'>
      <div className='max-w-290 w-full mx-auto flex flex-col max-lg:justify-center max-lg:items-center'>
        <div className='flex justify-between flex-wrap max-lg:justify-center max-lg:items-center gap-6'>
          <div className='max-w-42 flex flex-col gap-4.5 max-md:text-center'>
            <h1 className='font-semibold text-[26px] leading-[115.99%] tracking-[-2%] text-header-bg'>chat
              <span className='font-[275] text-[26px] leading-[115.99%] tracking-[-2%] text-header-bg'> app </span>
            </h1>

            <p className='w-full font-normal text-[15px] leading-[162%] text-cool-gray'>The last team chat you will ever need.</p>
          </div>
          
          <div className='flex gap-7.5 flex-wrap max-lg:justify-center max-md:text-center'>
            {FOOTER_DATA.map((section, index) => (
              <div key={index}>
                <h3 className='w-42.25 font-normal text-[18px] leading-[162%] text-dark-slate mb-5'>
                  {section.title}
                </h3>

                <ul className='flex flex-col gap-3'>
                  {section.links.map((item, a) => (
                      <a href="/" key={a}><li className='w-[168px] font-normal text-[13px] leading-[162%] text-cool-gray'>{item}</li></a>

                  ))}
                </ul>
              </div>

            ))}
          </div>
        </div>

        <span className='font-normal text-[13px] leading-[162%] text-cool-gray lg:mt-45 md:mt-35 sm:mt-25 mt-15'>© Copyright ChatApp Inc.</span>
      </div>
    </footer>
  )
}

export default Footer