"use client";

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { buttonVariants } from './ui/button';


function NavbarItem({link, label}: {link: string; label: string}) {
    const pathname = usePathname();
    const isActive = pathname === link;
  return (
    <div className='relative flex items-center'>
        <Link href={link} className={cn(buttonVariants({
            variant:'ghost'
        }),
        "w-full justify-start text-lg text-muted-foreground hover:text-foreground", isActive && "text-foreground")}>{label}</Link>
        {isActive && <div className='absolute 
        -bottom-0.5 left-1/2 hidden w-[80%] rounded-xl md:block -translate-x-1/2 h-0.5 bg-foreground'/>}
    </div>
  )
}

export default NavbarItem