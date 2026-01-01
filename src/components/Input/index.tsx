import React from "react"

type InputProps = React.ComponentProps<"input">
export const Input = ({ className, ...props }: InputProps) => {
    return (
        <input className={`text-3xl px-4 py-2 w-full rounded-2xl shadow-lg inset-shadow-sm ${className}`} {...props} />
    )
}
