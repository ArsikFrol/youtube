import { ReactNode } from 'react'

type Props = {
    title: string
    updatedAt: string
    children: ReactNode
}

export function LegalPage({ title, updatedAt, children }: Props) {
    return (
        <div className="max-w-[800px] mx-auto px-[20px] py-[40px]">
            <h1 className="text-[32px] font-light mb-[8px]">{title}</h1>
            <p className="text-[14px] text-gray-500 mb-[30px]">
                Дата вступления в силу: {updatedAt}
            </p>
            <div className="flex flex-col gap-y-[24px] text-[16px] leading-relaxed">
                {children}
            </div>
        </div>
    )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="text-[20px] font-medium mb-[10px]">{title}</h2>
            <div className="text-[15px] text-gray-700 leading-relaxed flex flex-col gap-y-[10px]">
                {children}
            </div>
        </section>
    )
}