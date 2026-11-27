import { cn } from "@/lib/utils";
import { Services } from "../UI/Services";

import { Form } from "./Form";
import { Btn } from "../UI/ForSign/Btn";
import { BackBtn } from "../UI/ForSign/BackBtn";

export function SignUp() {
    return (
        <>
            <div className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                'w-[500px] bg-gray-50 shadow p-[20px] rounded-2xl'
            )}>
                <div className='text-center'>
                    <div className='text-[20px] mb-[5px]'>Добро пожаловать на YouTube</div>
                    <div className='text-[14px] font-light'>Смотрите видео без ограничений</div>
                </div>
                <div className=''>
                    <Form />
                    <Services />
                    <Btn link="/signIn" text="Войти в аккаунт" />
                </div>
            </div>
            <BackBtn />
        </>
    )
}