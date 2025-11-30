import React from 'react'
import NavbarItem from './NavbarItem';
import { ThemeSwitcherBtn } from './ThemeSwitcherBtn';
import Logo from './Logo';

const itemList = [
    {name: 'Dashboard', link: '/'},
    {name: 'Transactions', link: '/transactions'},
    {name: 'Manage', link: '/manage'},
];
const Navbar = () => {
      return (
    <div className='hidden border-separate border-b bg-background md:block'>  
    <nav className='container flex items-center justify-between px-8'>
        <div className='flex h-20 min-h-[60px] items-center gap-x-4'>
            <Logo/>
            <div className='flex h-full'>
                {itemList.map((item)=>(
                   <NavbarItem key={item.name} label={item.name} link={item.link} />
                ))}
            </div>
               
        </div>
        <div className='flex items-center gap-2'>
                <ThemeSwitcherBtn/>
                
        </div>

    </nav>

    </div>
  )
}

export default Navbar