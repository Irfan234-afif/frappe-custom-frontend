import { cva, type VariantProps } from 'class-variance-authority'

export { default as Input } from './Input.vue'

export const inputVariants = cva(
    'bg-transparent',
    {
        variants: {
            variant: {
                default: 'border-gray-300 focus:border-primary text-gray-900 placeholder:text-gray-400',
                dark: 'border-white focus:border-white/60 text-white placeholder:text-white/60',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
)

export type InputVariants = VariantProps<typeof inputVariants>
