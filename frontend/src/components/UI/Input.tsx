'use client'

import { Control, FieldValues, Path, useController } from 'react-hook-form'
import { JSX, useId } from 'react'

import { cn } from '@/lib/utils'
import { Error } from './Error'

type Props<T extends FieldValues> = {
    control: Control<T>
    name: Path<T>
    label: string | JSX.Element
    placeholder?: string
    className?: string
}

export function Input<T extends FieldValues>(
    { control, name, label, className, placeholder }: Props<T>
) {
    const id = useId()
    const { field, fieldState } = useController({ control, name })

    return (
        <div>
            <div className='flex items-center justify-between'>
                <label htmlFor={id} className='text-[14px] font-light text-gray-700'>
                    {label}
                </label>
                <Error isError={fieldState.error?.message} />
            </div>
            <input id={id} value={field.value ?? ''} onChange={field.onChange} onBlur={field.onBlur}
                name={field.name} spellCheck='false' placeholder={placeholder}
                className={cn(
                    'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[20px] mt-[5px]',
                    'focus:outline-0 '
                )} />
        </div>
    )
}