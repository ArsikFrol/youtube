'use client'

import { ChevronDown, LanguagesIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useClickAway } from 'react-use'

import { cn } from '@/lib/utils'

type Language = 'ru' | 'en'

const languages: { value: Language, label: string }[] = [
    { value: 'ru', label: 'Русский' },
    { value: 'en', label: 'English' },
]

const LANGUAGES: Record<Language, string> = {
    ru: 'Русский',
    en: 'English',
};

export function Languages() {

    const [showLanguage, setShowLanguage] = useState<boolean>(false)
    const [language, setLanguage] = useState<Language>('ru')

    const ref = useRef<HTMLDivElement>(null)

    const clickLang = (lang: Language) => {
        setShowLanguage(false)
        setLanguage(lang)
    }

    useEffect(() => {
        const savedLanguage = localStorage.getItem('language') as Language | null

        if (savedLanguage) setLanguage(savedLanguage)
    }, [])

    useEffect(() => {
        localStorage.setItem('language', language)
    }, [language])

    useClickAway(ref, () => setShowLanguage(false))

    return (
        <div className='flex flex-col gap-[10px]'>
            <div className='flex items-center gap-[10px]'>
                <LanguagesIcon size={20} strokeWidth={1.5} />
                <div className='font-medium'>Язык интерфейса</div>
            </div>
            <div className={cn(
                'group w-[320px] rounded-2xl bg-white border border-transparent py-[10px] px-[20px]',
                'flex items-center justify-between',
                'hover:border-gray-300 transition-colors duration-300 cursor-pointer',
            )} onClick={() => setShowLanguage(!showLanguage)} ref={ref}>
                {LANGUAGES[language]}
                <ChevronDown size={25} strokeWidth={1}
                    className={cn(
                        'group-hover:scale-110 transition-transform duration-300',
                        showLanguage && 'rotate-180'
                    )} />
            </div>
            <div className={cn(
                'w-[320px] p-[5px] bg-white rounded-2xl shadow',
                'grid transition-[grid-template-rows,opacity] duration-300 ease-in-out',
                showLanguage ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            )}>
                <div className='overflow-hidden w-[310px] flex flex-col gap-y-[5px]'>
                    {languages.map((obj, i) => (
                        <div key={i} onClick={() => clickLang(obj.value)}
                            className={cn(
                                'px-[20px] py-[8px] rounded-xl',
                                language === obj.value
                                    ? 'bg-blue-500/10 text-blue-500'
                                    : 'transition-colors duration-200 hover:bg-gray-100 cursor-pointer'
                            )} >
                            {obj.label}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}