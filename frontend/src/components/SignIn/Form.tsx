'use client'

import { FieldError, useForm } from "react-hook-form"
import { signIn } from "next-auth/react"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"

import { cn } from "@/lib/utils"
import { useTypedRouter } from "@/hooks/useTypedRouter"
import { Error } from "../UI/Error"
import { SignIn, signInSchema } from "@/lib/schemas"

export function Form() {
    const router = useTypedRouter()

    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, formState, reset, setError } = useForm<SignIn>({
        resolver: zodResolver(signInSchema),
        mode: 'onTouched',
        defaultValues: { email: '', password: '' },
    })

    const onSubmit = async (data: SignIn) => {
        console.log('Валидные данные:', data)

        try {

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
            <Error isError={formState.errors.password} />
            <button type="submit" disabled={formState.isSubmitting}
                className={cn(
                    'bg-gray-200/50 w-full rounded-xl h-[40px] mt-[20px]',
                    formState.isValid && [
                        'bg-gray-200 text-black hover:translate-y-[2px] hover:bg-gray-300',
                        'transition duration-300 cursor-pointer'
                    ]
                )}>
                {formState.isSubmitting ? 'Отправка...' : 'Sign in'}
            </button>
            <Error isError={formState.errors.root as FieldError | undefined} className="text-center" />
        </form>
    )
}