import { cn } from "@/lib/utils"

type Props = {
    isError?: string,

    className?: string
}

export function Error({ isError, className }: Props) {
    return (
        <div className={cn(
            'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
            isError ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
            className,
        )}>
            <div className="overflow-hidden">
                <div className="text-red-500 text-[14px] font-light">
                    {isError}
                </div>
            </div>
        </div>
    )
}