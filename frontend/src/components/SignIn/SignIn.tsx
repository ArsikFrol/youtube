import { cn } from "@/lib/utils";
import { Form } from "./Form";
import { Services } from "../UI/Services";
import { BackBtn } from "../UI/ForSign/BackBtn";
import { Btn } from "../UI/ForSign/Btn";

export function SignIn() {
    return (
        <>
            <div className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                'w-[500px] bg-gray-50 shadow p-[20px] rounded-2xl'
            )}>
                <div className='text-center'>
                    <div className='text-[20px] mb-[5px]'>Рады видеть снова!</div>
                    <div className='text-[14px] font-light'>Ваши подписки и история ждут вас</div>
                </div>
                <div className=''>
                    <Form />
                    <Services />
                    <Btn link="/signUp" text="Зарегестрироваться" />
                </div>
            </div>
            <BackBtn />
        </>
    )
}