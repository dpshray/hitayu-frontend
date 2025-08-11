'use client'

import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { AtSignIcon } from "lucide-react"
import { toast } from "sonner"
import HttpService from "@/service/http.service"
import { Button } from "@/components/ui/button"
import FormInput from "@/components/formInput/FormInput"
import { useRouter } from "next/navigation"
import { useState } from "react"

const emailSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
})

export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const httpService = new HttpService()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(emailSchema),
  })

  const handleEmailSubmit = async (data: { email: string }) => {
    setIsLoading(true)
    try {
      await httpService.postRequest({
        url: "/forget-password",
        data: { email: data.email },
      })
      toast.success("Reset code sent to your email.")
      localStorage.setItem("reset_email", data.email) 
      router.push("/login/reset-password") 
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Failed to send reset code."
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-4 py-16 md:py-32">
      <form
        onSubmit={handleSubmit(handleEmailSubmit)}
        className="w-full max-w-md rounded-xl border bg-white p-8 shadow-md dark:border-zinc-800 dark:bg-zinc-900"
      >
        <h1 className="text-xl font-semibold text-center">Forgot Password</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Enter your email to receive a reset code
        </p>

        <FormInput
          id="email"
          label="Email"
          placeholder="Enter your email"
          icon={<AtSignIcon size={16} />}
          register={register}
          error={errors.email?.message}
        />

        <Button type="submit" className="mt-6 w-full">
          {isLoading ? "Sending..." : "Send Reset Code"}
        </Button>
      </form>
    </section>
  )
}
