import { ClipLoaderUI } from '@/components/UI/ClipLoader'
import { cn } from '@/lib/utils'

export function Loading() {
    return (
        <div className={cn(
            '',
        )}>
            <ClipLoaderUI />
        </div>
    )
}