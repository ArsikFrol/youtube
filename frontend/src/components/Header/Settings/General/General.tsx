'use client'

import { useState, useEffect } from 'react'
import { Sun, Moon, Monitor, Palette } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Title } from '../Title'
import { Languages } from './Languages'
import { Theme } from './Theme'

export function General() {
    return (
        <div className='flex flex-col gap-[30px]'>
            <Title title='Общие' />
            <Theme />
            <Languages />
        </div>
    )
}