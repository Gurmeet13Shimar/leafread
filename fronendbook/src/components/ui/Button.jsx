import { cn } from "../../utils/cn"

const Button = ({ className, variant = "default", size = "default", children, ...props }) => {
  const variants = {
    default: "bg-pink-500 text-white hover:bg-pink-600",
    secondary: "bg-beige-100 text-pink-800 hover:bg-beige-200 border border-pink-200",
    outline: "border border-pink-300 text-pink-700 hover:bg-pink-50",
    ghost: "text-pink-700 hover:bg-pink-50",
  }

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
    icon: "h-10 w-10",
  }

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export { Button }
