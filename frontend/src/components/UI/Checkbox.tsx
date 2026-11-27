import { JSX, useId } from "react"
import { Control, FieldValues, Path, useController } from "react-hook-form"

import { cn } from "@/lib/utils"
import { Error } from "./Error"

type Props<T extends FieldValues> = {
    control: Control<T>
    name: Path<T>
    label: string | JSX.Element
    className?: string
}

export function Checkbox<T extends FieldValues>({
    control, name, label, className,
}: Props<T>) {

    const id = useId()
    const { field, fieldState } = useController({ control, name })

    return (
        <div className={cn('flex flex-col gap-y-[5px]', className)}>
            <label htmlFor={id} className="flex items-center gap-x-[10px]" >
                <input id={id} type="checkbox" checked={field.value ?? false}
                    onChange={(e) => field.onChange(e.target.checked)} onBlur={field.onBlur} ref={field.ref}
                    className="peer sr-only" />
                <span className={cn(
                    'mt-[2px] w-[20px] h-[20px] rounded-md border-2 transition-all duration-200',
                    'flex items-center justify-center shrink-0',
                    field.value
                        ? 'bg-red-500 border-red-500'
                        : 'bg-white border-gray-300',
                    fieldState.error && 'border-red-500',
                    'peer-focus-visible:ring-2 peer-focus-visible:ring-red-400/50',
                )}>
                    {field.value && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white"
                            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    )}
                </span>
                <span className="text-[16px] font-extralight">
                    {label}
                </span>
            </label>
            <Error isError={fieldState.error?.message} />
        </div>
    )
}