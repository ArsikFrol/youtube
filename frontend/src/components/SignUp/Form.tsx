'use client'

import { FieldError, useForm } from "react-hook-form"
import { getSession, signIn } from "next-auth/react"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"

import { cn } from "@/lib/utils"
import { useTypedRouter } from "@/hooks/useTypedRouter"
import { Error } from "../UI/Error"
import { SignUp, signUpSchema } from "@/lib/schemas"
import { Consent } from "./Consent"
import { postProfile } from "@/services/auth"
import { useAuthStore } from "@/store/AuthStore"

export function Form() {
    const router = useTypedRouter()
    const { setUserId } = useAuthStore()

    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, formState, reset, setError, control } = useForm<SignUp>({
        resolver: zodResolver(signUpSchema),
        mode: 'onTouched',
        defaultValues: {
            email: '', password: '', name: '', agreeAdvertisement: false, agreePersonalData: true, userName: ''
        },
    })

    const onSubmit = async (data: SignUp) => {
        console.log('Валидные данные:', data)

        try {

            await postProfile(data)

            const result = await signIn('credentials', {
                email: data.email,
                password: data.password,
                redirect: false,
            })

            if (result?.error) {
                setError('root', {
                    message: 'Аккаунт создан, но войти не удалось. Попробуйте войти вручную.',
                })
                return
            }

            const session = await getSession()
            if (session?.user?.id) {
                setUserId(session.user.id)
            }

            reset()
            router.push('/')

        } catch (error) {
            console.log(`Ошибка: ${error}`)
            setError('root', {
                message: 'Что-то пошло не так. Попробуйте позже',
            })
        }

    }

    const classForEye = 'hover:scale-110 transition-transform duration-300 cursor-pointer'

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register('name')} spellCheck='false' placeholder='Ivan Ivanov'
                className={cn(
                    'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[20px] mt-[20px]',
                    'focus:outline-0 '
                )} />
            <Error isError={formState.errors.name} />
            <input {...register('userName')} spellCheck='false' placeholder='ivanov_ivan'
                className={cn(
                    'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[20px] mt-[20px]',
                    'focus:outline-0 '
                )} />
            <Error isError={formState.errors.userName} />
            <input {...register('email')} spellCheck='false' placeholder='ivanov.ivan@mail.ru'
                className={cn(
                    'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[20px] mt-[20px]',
                    'focus:outline-0 '
                )} />
            <Error isError={formState.errors.email} />
            <div className="relative">
                <input {...register('password')} type={showPassword ? 'text' : 'password'} spellCheck='false'
                    className={cn(
                        'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[40px] mt-[20px]',
                        'focus:outline-0'
                    )} placeholder='pasSwor$1' />
                <div onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 mt-[10px] text-gray-500">
                    {showPassword ? <EyeOff size={18} className={classForEye} /> : <Eye size={18} className={classForEye} />}
                </div>
            </div>
            <Error isError={formState.errors.root as FieldError | undefined} className="text-center" />
            <Consent control={control} />
            <Error isError={formState.errors.password} />
            <button type="submit" disabled={formState.isSubmitting}
                className={cn(
                    'bg-gray-200/50 w-full rounded-xl h-[40px] mt-[20px]',
                    formState.isValid && [
                        'bg-gray-200 text-black hover:translate-y-[2px] hover:bg-gray-300',
                        'transition duration-300 cursor-pointer'
                    ]
                )}>
                {formState.isSubmitting ? 'Отправка...' : 'Sign up'}
            </button>
        </form>
    )
}