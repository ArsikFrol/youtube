import { Monitor, Moon, Palette, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

type TTheme = 'light' | 'dark' | 'system'

const themes: { value: TTheme, label: string, icon: React.ReactNode }[] = [
    { value: 'light', label: 'Светлая', icon: <Sun size={20} strokeWidth={1.5} /> },
    { value: 'dark', label: 'Тёмная', icon: <Moon size={20} strokeWidth={1.5} /> },
    { value: 'system', label: 'Системная', icon: <Monitor size={20} strokeWidth={1.5} /> },
]

export function Theme() {

    const [theme, setTheme] = useState<TTheme>('system')

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as TTheme | null

        if (savedTheme) setTheme(savedTheme)
    }, [])

    useEffect(() => {
        localStorage.setItem('theme', theme)
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark' ||
            (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
        )
    }, [theme])

    return (
        <div className='flex flex-col gap-[12px]'>
            <div className='flex items-center gap-[10px]'>
                <Palette size={20} strokeWidth={1.5} />
                <div className='font-medium'>Тема оформления</div>
            </div>
            <div className='flex gap-[10px]'>
                {themes.map((item, i) => (
                    <div key={i} onClick={() => setTheme(item.value)}
                        className={cn(
                            'flex flex-col items-center gap-y-[5px] px-[20px] py-[14px]',
                            'bg-white rounded-xl border border-transparent transition-colors duration-200',
                            theme === item.value
                                ? 'border-blue-500 bg-blue-500/10 text-blue-500'
                                : 'hover:border-gray-300 transition-[border] duration-300 cursor-pointer'
                        )} >
                        {item.icon}
                        <div className='text-[14px]'>{item.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}