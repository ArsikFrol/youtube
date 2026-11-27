import { cn } from '@/lib/utils'

export function Title(
    {
        className,
        title
    }: {
        className?: string,
        title: string
    }
) {
    return (
        <div className={cn(
            'text-[22px] text-center',
            className
        )}>
            {title}
        </div>
    )
}