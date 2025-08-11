'use client'

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { useState } from "react"

export default function FormInput({
  id,
  label,
  type = "text",
  placeholder,
  icon,
  error,
  register,
  showToggle = false,
}: {
  id: string,
  label: string,
  type?: string,
  placeholder?: string,
  icon?: React.ReactNode,
  error?: string,
  register: any,
  showToggle?: boolean,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const inputType = showToggle ? (showPassword ? "text" : "password") : type

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={inputType}
          placeholder={placeholder}
          className={`peer ps-9 ${showToggle ? "pe-10" : ""}`}
          autoComplete={id}
          {...register(id)}
        />
        {icon && (
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80">
            {icon}
          </div>
        )}
        {showToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 end-0 flex w-9 items-center justify-center text-muted-foreground/80 hover:text-foreground focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
