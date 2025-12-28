import * as React from "react"
import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
export interface NeoButtonProps extends ButtonProps {
  activeColor?: string;
}
const NeoButton = React.forwardRef<HTMLButtonElement, NeoButtonProps>(
  ({ className, variant, size, activeColor = "bg-yellow-400", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          "relative border-4 border-black rounded-2xl transition-all duration-200",
          "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
          "active:translate-x-[0px] active:translate-y-[0px] active:shadow-none",
          activeColor,
          className
        )}
        {...props}
      />
    )
  }
)
NeoButton.displayName = "NeoButton"
export { NeoButton }