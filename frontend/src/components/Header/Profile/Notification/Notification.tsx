import { cn } from '@/lib/utils'

export function Notification(
    {
        className
    }: {
        className?: string
    }
) {
    return (
        <div className={cn(
            '',
            className
        )}>

        </div>
    )
}