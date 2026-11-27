'use client'

import { SearchIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useClickAway } from "react-use"
import { usePathname, useSearchParams } from "next/navigation"

import { cn } from "@/lib/utils"
import { List } from "./List"
import { useTypedRouter } from "@/hooks/useTypedRouter"

export default function Search() {
    const searchParams = useSearchParams()
    const pathName = usePathname()
    const router = useTypedRouter()

    const page = pathName.split('/')[1]

    const [value, setValue] = useState<string>('')
    const [showList, setShowList] = useState<boolean>(false)

    const ref = useRef<HTMLDivElement>(null)

    const clickSearchIcon = () => {
        if (value.length) router.push(`/videos?search=${value}`)

        setShowList(false)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Escape') {
            e.currentTarget.blur()
            setShowList(false)
        }

        if (e.key === 'Enter') {
            e.preventDefault()
            setShowList(false)
            sessionStorage.setItem('search', value)

            if (value === '') {
                router.push('/')
            } else router.push(`/videos?search=${value}`)
        }
    }

    useEffect(() => setValue(searchParams.get('search') ?? ''), [])

    useEffect(() => {
        const saved = sessionStorage.getItem('search')
        if (saved) setValue(saved)
    }, [])

    useClickAway(ref, () => setShowList(false))

    if (page === 'settings' || page === 'history' || page === 'liked-videos' || page === 'watch-later') return

    return (
        <div ref={ref} className="flex flex-col">
            <div className={cn(
                "relative flex items-center border border-gray-300 rounded-2xl",
                'focus-within:border-gray-400'
            )}>
                <input value={value} onChange={e => setValue(e.target.value)}
                    spellCheck='false'
                    className={cn(
                        'w-[550px] h-[40px] px-[20px]',
                        'focus:outline-none'
                    )} placeholder='Search' onClick={() => setShowList(true)}
                    onKeyDown={handleKeyDown} />
                <div className={cn(
                    'group bg-gray-100 w-[60px] h-[40px] flex items-center justify-center rounded-r-2xl',
                    'border-l border-gray-300',
                    value.length > 0 ? 'hover:bg-gray-200 transition-colors cursor-pointer' : '',
                )} onClick={clickSearchIcon}>
                    <SearchIcon className={cn(
                        value.length > 0 ? "group-hover:scale-110 transition-transform duration-300" : ''
                    )} />
                </div>
            </div>
            <div className='relative w-[610px]'>
                <List value={value} showList={showList} setShowList={setShowList} setValue={setValue} />
            </div>
        </div>
    )
}