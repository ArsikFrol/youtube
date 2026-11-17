'use client'

import { Menu } from 'lucide-react'
import Image from 'next/image'
import { useClickAway } from 'react-use'
import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

import logo from '../../../public/logo.webp'
import { useTypedRouter } from '@/hooks/useTypedRouter'
import Navigation from '../Navigation/Navigation'
import { cn } from '@/lib/utils'

export default function Logo() {
    const router = useTypedRouter()

    const pathName = usePathname()
    const page = pathName.split('/')[1]

    const [showNav, setShowNav] = useState<boolean>(false)

    const ref = useRef<HTMLDivElement>(null)

    const clickMenu = () => {
        if (page.length === 0) return /* setShowOnlyIcon(!showOnlyIcon) */
        else setShowNav(!showNav)
    }

    useClickAway(ref, () => setShowNav(false))

    return (
        <>
            <div className='flex items-center gap-x-[30px]'>
                <Menu className='hover:scale-110 transition-transform duration-300 cursor-pointer'
                    onClick={clickMenu} />
                <Image src={logo} alt='' width={95} height={21} draggable='false'
                    className='hover:rotate-1 transition-transform duration-300 cursor-pointer'
                    onClick={() => router.push('/')} />
            </div>
            <div className={cn(
                'fixed top-0 left-0 w-full h-screen z-50',
                showNav ? 'bg-black/50' : 'w-0'
            )}>
                <div ref={ref} className={cn(
                    'absolute left-0 top-0 bg-white w-[250px] h-full',
                    'transition-transform duration-300 ease-out',
                    showNav ? 'translate-x-0' : '-translate-x-full',
                )} >
                    <div className='flex items-center gap-x-[30px] px-[30px] my-[20px]'>
                        <Menu className='hover:scale-110 transition-transform duration-300 cursor-pointer'
                            onClick={clickMenu} />
                        <Image src={logo} alt='' width={95} height={21} draggable='false'
                            className='hover:rotate-1 transition-transform duration-300 cursor-pointer'
                            onClick={() => router.push('/')} />
                    </div>
                    <div className='mx-[20px]'>
                        <Navigation />
                    </div>
                </div>
            </div>

        </>
    )
}