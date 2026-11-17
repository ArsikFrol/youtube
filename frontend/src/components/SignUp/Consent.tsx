import { Control } from "react-hook-form"

import { SignUp } from "@/lib/schemas"
import { Checkbox } from "../UI/Checkbox"
import { AdvertisementLabel, PersonalDataLabel } from "./constants"

type Props = {
    control: Control<SignUp>
}

export function Consent({ control }: Props) {
    return (
        <div className="flex flex-col gap-y-[10px] mt-[10px]">
            <Checkbox<SignUp> control={control} label={<PersonalDataLabel />}
                name='agreePersonalData' className='mt-[15px]' />
            <Checkbox<SignUp> control={control} label={<AdvertisementLabel />}
                name='agreeAdvertisement' className='mt-[15px]' />
        </div>
    )
}