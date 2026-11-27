import { cn } from '@/lib/utils'
import { Videos } from '../Videos/Videos'
import { Shorts } from '../Shorts/Shorts'

export function All(
    { search }:
        { search: string }
) {
    return (
        <div className={cn(
            ''
        )}>
            <Videos search={search} />
            <Shorts search={search} />
            <Videos search={search} />
        </div>
    )
}