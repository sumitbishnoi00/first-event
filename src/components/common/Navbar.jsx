import React from 'react'
import { NAVBAR_LIST } from '../../utils/helper'

export const Navbar = () => {
    return (
        <div>
            <header className='px-2.5 bg-header-bg py-7.5'>
                <nav className='max-w-290 w-full mx-auto flex items-center justify-between'>
                    <h1 className='font-semibold text-[26px] leading-[115.99%] tracking-[-2%] text-white cursor-pointer'>chat
                        <span className='font-[275] text-[26px] leading-[115.99%] tracking-[-2%] text-white'> app </span>
                    </h1>

                    <input type="checkbox" hidden id='menu-checkbox' className='menu-checkbox relative z-10'/>
                        <label for="menu-checkbox" className='flex flex-col items-center justify-center gap-1 relative cursor-pointer z-10 md:hidden'>

                            <span className='w-6 h-1 bg-white rounded-sm flex'></span>
                            <span className='w-6 h-1 bg-white rounded-sm flex'></span>
                            <span className='w-6 h-1 bg-white rounded-sm flex'></span>
                        </label>
                        <div className='nav flex max-md:flex-col transition-all duration-300 gap-7.5 items-center'>
                            <ul className='nav-menu flex items-center gap-7.5'>
                                {NAVBAR_LIST.map((item , index) => (
                                    <a href={item.link} key={index}><li className='font-medium text-[14px] leading-[100%] text-white hover:text-red-500 transition-all duration-300'>{item.title}</li></a>
                                ))}
                            </ul>
                            <button className='py-3 px-6 bg-button-bg text-white rounded-[210px] font-medium text-[14px] leading-[100%] hover:text-button-bg hover:bg-white cursor-pointer transition-all duration-300'>Try It Free</button>
                        </div>
                </nav>
            </header>
        </div>
    )
}
