'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { AtSignIcon, LockIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import HttpService from '@/service/http.service'
import { useRouter } from "next/navigation";
import FormInput from '@/components/formInput/FormInput'
import { getAccessToken } from '../../utils/auth'

const schema = yup.object({
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
})

export default function LoginPage() {
    const [loading, setLoading] = useState(false)
    const httpService = new HttpService()
    const router = useRouter()
    
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) })

    useEffect(() => {
        const token = getAccessToken()
        if (typeof window !== 'undefined' && token) {
        router.replace('/admin')
        }
    }, [router])

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const response = await httpService.postRequest({
                url: '/login',
                data: data
            });
            if (response?.data) {
                localStorage.setItem('_at', response?.data?.access_token);
                router.push('/admin/dashboard');
            }
            console.log('Login response:', response?.data);

            toast.success('Login successful! Redirecting...')
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message || 'Login failed. Please try again.'
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }


    return (
        <section className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-16 dark:bg-black md:py-32">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-md rounded-xl border bg-white p-8 shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
                <div className="text-center">
                    <Link href="/" aria-label="Go home">
                        <Image
                            src="/logo.png"
                            alt="Hitayu Clinic"
                            width={48}
                            height={48}
                            className="mx-auto mb-2"
                            priority
                        />
                    </Link>
                    <h1 className="text-xl font-semibold">Sign In to Hitayu Clinic</h1>
                    <p className="text-sm text-muted-foreground">Welcome back! Sign in to continue</p>
                </div>

                <div className="mt-6 space-y-5">
                    <div className="space-y-2">
                        <FormInput
                            id="email"
                            label="Email"
                            placeholder="Email"
                            icon={<AtSignIcon size={16} />}
                            register={register}
                            error={errors.email?.message}
                            />
                    </div>

                    <div className="space-y-2">
                        <FormInput
                            id="password"
                            label="Password"
                            placeholder="Password"
                            icon={<LockIcon size={16} />}
                            register={register}
                            error={errors.password?.message}
                            showToggle
                        />
                    </div>

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In'}
                    </Button>
                </div>

                <div className="my-6 flex items-center justify-between text-sm text-muted-foreground">
                    <Link href="/login/forget-password" className="hover:underline">Forgot Password?</Link>
                    <Link href="#" className="hover:underline">Create Account</Link>
                </div>
            </form>
        </section>
    )
}
