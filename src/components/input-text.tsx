import type React from "react";
import { TextVariants } from "./text";
import { cva, cx, type VariantProps } from "class-variance-authority";

export const inputTextVariants = cva(
    `border-b border-solid border-gray-200 focus:border-pink-base
    bg-transparent outline-none`, {
    variants: {
        size: {
            md: "pb-2 px-2"
        },
        disabled: {
            true: "pointer-events-none"
        }
    },
    defaultVariants: {
        size: "md",
        disabled: false
    }
});

interface InputTextProps extends Omit<React.ComponentProps<"input">, "size" | "disabled">, VariantProps<typeof inputTextVariants> {

}

export default function InputText({
    size,
    disabled,
    className,
    ...props
}: InputTextProps) {
    return (
        <input
            className={cx(
                inputTextVariants({size, disabled}),
                TextVariants(),
                className
            )}
            {...props}
        />
    )
}