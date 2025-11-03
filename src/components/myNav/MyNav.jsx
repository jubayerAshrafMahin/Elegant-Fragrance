import { Bell, Menu, Search, X } from 'lucide-react';
import React, { useState } from 'react';

const MyNav = () => {
    const [menuOpened, setMenuOpened] = useState(false);
    console.log(menuOpened);
    
    return(
        <div className='py-4 px-4 sticky top-0 z-50 bg-amber-50/40 shadow-sm backdrop-blur-xs'>
            <div className={`absolute top-12 ${menuOpened? 'left-4':'-left-24'} border-[0.5px] border-purple-400 px-2 rounded-lg duration-300`}>
                <ul className='text-center'>
                    <li className='hover:bg-indigo-300'>Home</li>
                    <li className='hover:bg-indigo-300'>Gallery</li>
                    <li className='hover:bg-indigo-300'>About us</li>
                    <li className='hover:bg-indigo-300'>Contact</li>
                </ul>
            </div>
            <div className='max-w-7xl mx-auto flex items-center justify-between'>
                <div className='flex justify-center items-center gap-4'>
                    {
                        (!menuOpened)? (
                            <Menu className={`cursor-pointer inline lg:hidden`}
                                onClick={()=>setMenuOpened(!menuOpened)}></Menu>
                        ) : (
                            <X className={`cursor-pointer inline lg:hidden`}
                                onClick={()=>setMenuOpened(!menuOpened)}></X>
                        )
                    }
                    <h2 className='text-xl font-semibold text-amber-400 text-shadow-2xs'>ElegantFragrance</h2>
                </div>
                <ul className='lg:flex items-center justify-center gap-6 hidden'>
                    <li><a href="">Home</a></li>
                    <li><a href="">Gallery</a></li>
                    <li><a href="">About us</a></li>
                    <li><a href="">Contact</a></li>
                </ul>
                <div className='flex items-center justify-center gap-4'>
                    <Search></Search>
                    <Bell></Bell>
                </div>
                
            </div>
        </div>
    )
};

export default MyNav;