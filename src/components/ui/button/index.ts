import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 cursor-pointer outline-none',
    {
        variants: {
            variant: {
                default: 'bg-primary text-white shadow-xs hover:bg-primary/90',
                destructive: 'bg-red-600 text-white shadow-xs hover:bg-red-600/90',
                outline: 'border bg-white shadow-xs hover:bg-gray-50',
                secondary: 'bg-gray-100 text-gray-900 shadow-xs hover:bg-gray-100/80',
                ghost: 'hover:bg-gray-100',
                link: 'text-primary underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-9 px-4 py-2',
                sm: 'h-8 rounded-md gap-1.5 px-3',
                lg: 'h-10 rounded-md px-6',
                icon: 'size-9',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
