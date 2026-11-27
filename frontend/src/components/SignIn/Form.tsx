'use client'

import { useForm } from "react-hook-form"
import { signIn } from "next-auth/react"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"

import { cn } from "@/lib/utils"
import { useTypedRouter } from "@/hooks/useTypedRouter"
import { Error } from "../UI/Error"
import { SignIn, signInSchema } from "@/lib/schemas"
import { Input } from "../UI/Input"

export function Form() {
    const router = useTypedRouter()

    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, formState, reset, setError, control } = useForm<SignIn>({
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
                    message: 'Неверная почта или пароль',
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
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-[15px] mt-[20px]">
            <Input<SignIn> control={control} label={'Email'} name="email" placeholder="ivanov.ivan@mail.ru" />
            <div className="relative">
                <div className='flex items-center justify-between'>
                    <label htmlFor='password' className='text-[14px] font-light text-gray-700'>
                        Password
                    </label>
                    <Error isError={formState.errors.password?.message} />
                </div>
                <input id="password" {...register('password')} type={showPassword ? 'text' : 'password'} spellCheck='false'
                    className={cn(
                        'w-full border border-gray-400 rounded-xl shadow h-[40px] pl-[15px] pr-[40px] mt-[5px]',
                        'focus:outline-0'
                    )} placeholder='pasSwor$1' />
                <div onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 mt-[10px] text-gray-500">
                    {showPassword ? <EyeOff size={18} className={classForEye} /> : <Eye size={18} className={classForEye} />}
                </div>
            </div>
            <button type="submit" disabled={formState.isSubmitting}
                className={cn(
                    'bg-gray-200/50 w-full rounded-xl h-[40px]',
                    formState.isValid && [
                        'bg-gray-200 text-black hover:translate-y-[2px] hover:bg-gray-300',
                        'transition duration-300 cursor-pointer'
                    ]
                )}>
                {formState.isSubmitting ? 'Отправка...' : 'Sign in'}
            </button>
            <Error isError={formState.errors.root?.message} className="text-center" />
        </form>
    )
}