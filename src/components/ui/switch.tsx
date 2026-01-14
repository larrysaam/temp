import * as React from "react"
import { cn } from "@/lib/utils"
import { Switch as ShadcnSwitch } from "@/components/ui/shadcn/switch"

const Switch = React.forwardRef<
  React.ElementRef<typeof ShadcnSwitch>,
  React.ComponentPropsWithoutRef<typeof ShadcnSwitch>
>(({ className, ...props }, ref) => {
  return (
    <ShadcnSwitch
      className={cn("peer h-5 w-9 rounded-full border-2 border-transparent ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:hover:bg-primary/90", className)}
      {...props}
      ref={ref}
    />
  )
})
Switch.displayName = "Switch"

export { Switch }