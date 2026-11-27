'use client'

import { Settings, UserRound, Clock, Bell, Zap, ShieldCheck, Link, CreditCard, Wrench, ChevronLeft } from 'lucide-react'
import React from "react"

import { PageSettings } from '@/app/(haveHeader)/settings/page'
import { cn } from '@/lib/utils'

type Elem = {
    slug: PageSettings,
    name: string,
    icon: React.ReactElement
}

const settingsElems: Elem[] = [
    { slug: 'general', name: 'Общие', icon: <Settings size={25} strokeWidth={1.5} /> },
    { slug: 'account', name: 'Account', icon: <UserRound size={25} strokeWidth={1.5} /> },
    { slug: 'time-management', name: 'Time management', icon: <Clock size={25} strokeWidth={1.5} /> },
    { slug: 'notifications', name: 'Notifications', icon: <Bell size={25} strokeWidth={1.5} /> },
    { slug: 'playback-performance', name: 'Playback and performance', icon: <Zap size={25} strokeWidth={1.5} /> },
    { slug: 'privacy', name: 'Privacy', icon: <ShieldCheck size={25} strokeWidth={1.5} /> },
    { slug: 'connected-apps', name: 'Connected apps', icon: <Link size={25} strokeWidth={1.5} /> },
    { slug: 'billing-payments', name: 'Billing and payments', icon: <CreditCard size={25} strokeWidth={1.5} /> },
    { slug: 'advanced-settings', name: 'Advanced settings', icon: <Wrench size={25} strokeWidth={1.5} /> },
]

export function SettingsNav({
    className,
    setActivePage,
    activePage,
}: {
    className?: string,
    setActivePage: (value: PageSettings) => void,
    activePage: PageSettings,
}) {

    const clickElem = (slug: PageSettings) => {
        setActivePage(slug)
    }

    return (
        <div className={cn(
            "flex flex-col h-fit bg-gray-200 rounded-2xl p-[5px]",
            className
        )}>
            {
                settingsElems.map((obj, i) => {
                    const active = activePage === obj.slug

                    return (
                        <div key={i} className={cn(
                            'flex items-center gap-x-[10px] px-[20px] py-[10px] rounded-2xl',
                            'transition-colors duration-300',
                            active ? 'bg-white' : 'group cursor-pointer'
                        )} onClick={() => clickElem(obj.slug)}>
                            {obj.icon}
                            <div className={cn(
                                'text-[18px] font-light',
                                'group-hover:translate-x-[5px] transition-transform duration-300'
                            )}>{obj.name}</div>
                        </div>
                    )
                })
            }
        </div>
    )
}