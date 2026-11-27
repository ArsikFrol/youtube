'use client'

import { useState } from "react";
import { X } from "lucide-react";

import { SettingsNav } from "@/components/SettingsNav";
import { cn } from "@/lib/utils";
import { General } from "@/components/Header/Settings/General/General";
import { Account } from "@/components/Header/Settings/Account";
import { TimeManagement } from "@/components/Header/Settings/TimeManagement";
import { Notifications } from "@/components/Header/Settings/Notifications";
import { Playback } from "@/components/Header/Settings/Playback";
import { Privacy } from "@/components/Header/Settings/Privacy";
import { ConnectedApps } from "@/components/Header/Settings/ConnectedApps";
import { Billing } from "@/components/Header/Settings/Billing";
import { Advanced } from "@/components/Header/Settings/Advanced";

export type PageSettings =
    | 'general'
    | 'account'
    | 'time-management'
    | 'notifications'
    | 'playback-performance'
    | 'privacy'
    | 'connected-apps'
    | 'billing-payments'
    | 'advanced-settings'
    | ''

const SETTINGS_PAGES: Record<PageSettings, React.ReactNode> = {
    'general': <General />,
    'account': <Account />,
    'time-management': <TimeManagement />,
    'notifications': <Notifications />,
    'playback-performance': <Playback />,
    'privacy': <Privacy />,
    'connected-apps': <ConnectedApps />,
    'billing-payments': <Billing />,
    'advanced-settings': <Advanced />,
    '': null,
}

export default function page() {
    const [activePage, setActivePage] = useState<PageSettings>('')

    return (
        <div className='h-[calc(100vh-80px)] flex items-center gap-[20px]'>
            <SettingsNav setActivePage={setActivePage} activePage={activePage}
                className={cn(
                    'transition-[margin] duration-300 ease-in-out',
                    activePage === '' ? 'ml-[calc(50%-125px)]' : 'ml-0'
                )} />
            <div className={cn(
                'relative flex-1 h-full bg-gray-200 rounded-2xl p-[20px]',
                'transition-opacity duration-300 ease-in-out',
                activePage === '' ? 'opacity-0 pointer-events-none' : 'opacity-100'
            )}>
                {SETTINGS_PAGES[activePage]}
                <div className={cn(
                    'group absolute right-[10px] top-[10px] bg-gray-300 rounded-2xl',
                    'w-[40px] h-[40px] flex items-center justify-center cursor-pointer'
                )} onClick={() => setActivePage('')}>
                    <X size={25} strokeWidth={1}
                        className="group-hover:rotate-12 transition-transform duration-300" />
                </div>
            </div>
        </div>
    )
}