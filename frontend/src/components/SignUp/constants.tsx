import { useTypedRouter } from "@/hooks/useTypedRouter"
import { cn } from "@/lib/utils"

const link = cn(
    "underline mx-[5px]",
    "hover:text-black/50 transition-colors duration-300 cursor-pointer"
)

const dottedLink = cn(
    "underline decoration-dotted mx-[5px]",
    "hover:text-black/50 transition-colors duration-300 cursor-pointer"
)

export function PersonalDataLabel() {
    const router = useTypedRouter()

    return (
        <div className="text-[14px]">
            Я даю
            <span className={link} onClick={() => router.push("/personalDataPolicy")
            }>
                согласие
            </span>
            на обработку персональных данных в соответствии с
            < span className={link} onClick={() => router.push("/personalDataPolicy")}>
                Политикой обработки персональных данных
            </span>
        </div>
    )
}

export function AdvertisementLabel() {
    const router = useTypedRouter()

    return (
        <div className="text-[14px]">
            Я
            < span className={dottedLink} onClick={() => router.push("/obtainingAdvertising")
            }>
                согласен
            </span>
            на получение рекламы и рекламной рассылки по сетям электросвязи
        </div>
    )
}