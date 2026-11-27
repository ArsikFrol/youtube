'use client'

import { SearchIcon } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

export function Search(
    { setSearch }:
        { setSearch: (value: string) => void }
) {
    const [value, setValue] = useState<string>('')

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setSearch(value)
        }
    }

    const clickSearch = () => {
        setSearch(value)
    }

    return (
        <div className={cn(
            "relative flex items-center justify-between border border-gray-300 rounded-2xl",
            'focus-within:border-gray-400'
        )}>
            <input value={value} onChange={e => setValue(e.target.value)}
                spellCheck='false' onKeyDown={handleKeyDown}
                className={cn(
                    'w-[238px] h-[40px] px-[20px]',
                    'focus:outline-none'
                )} placeholder='Search' />
            <div className={cn(
                'group bg-gray-100 w-[50px] h-[40px] flex items-center justify-center rounded-r-2xl',
                'border-l border-gray-300',
                value.length > 0 ? 'hover:bg-gray-200 transition-colors cursor-pointer' : '',
            )}>
                <SearchIcon size={20} className={cn(
                    value.length > 0 ? "group-hover:scale-110 transition-transform duration-300" : ''
                )} onClick={clickSearch} />
            </div>
        </div>
    )
}