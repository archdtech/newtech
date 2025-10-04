import NextLink from 'next/link'
import { cn } from '@/lib/utils'

interface LinkProps extends React.ComponentProps<typeof NextLink> {
  className?: string
}

export function Link({ className, ...props }: LinkProps) {
  return (
    <NextLink 
      className={cn(
        "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline-offset-4 hover:underline transition-colors",
        className
      )} 
      {...props} 
    />
  )
}