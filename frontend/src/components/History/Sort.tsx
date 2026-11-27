import { cn } from '@/lib/utils'
import { SortHistory } from './History'

const listSort: { name: SortHistory }[] = [
    { name: 'All' },
    { name: 'Videos' },
    { name: 'Shorts' },
    { name: 'Podcasts' },
    { name: 'Music' }
]

export function Sort(
    {
        setActiveSort,
        activeSort
    }: {
        setActiveSort: (value: SortHistory) => void,
        activeSort: SortHistory
    }
) {

    const clickElem = (sort: SortHistory) => {
        setActiveSort(sort)
    }

    return (
        <div className={cn(
            'flex items-center gap-x-[20px] mb-[20px] pt-[2px]',
        )}>
            {
                listSort.map((obj, i) => {
                    return (
                        <div key={i} className={cn(
                            'px-[30px] rounded-xl h-[40px] flex items-center justify-center',
                            'hover:translate-y-[-2px] transition-[translate,background] duration-300 cursor-pointer',
                            activeSort === obj.name ? 'bg-gray-300' : 'bg-gray-100'
                        )} onClick={() => clickElem(obj.name)}>
                            {obj.name}
                        </div>
                    )
                })
            }
        </div>
    )
}