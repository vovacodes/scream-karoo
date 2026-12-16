import type { ComponentProps } from "react"
import {
  Slider as SliderRoot,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import { cn } from "cn"

type SliderProps = Omit<ComponentProps<typeof SliderRoot<number>>, "className" | "children"> & {
  className?: string
}

function Slider({ className, "aria-label": label, ...props }: SliderProps) {
  return (
    <SliderRoot<number>
      data-slot="slider"
      thumbAlignment="edge"
      className={cn("flex h-11 w-full min-w-0 items-center select-none data-disabled:opacity-50", className)}
      {...props}
    >
      <SliderControl className="flex h-full w-full cursor-pointer touch-none items-center [-webkit-touch-callout:none]">
        <SliderTrack className="relative h-2 w-full rounded-full bg-input/90">
          <SliderIndicator className="rounded-full bg-primary" />
          <SliderThumb
            aria-label={label}
            className="block h-4 w-6 rounded-full bg-white shadow-md ring-1 ring-black/10 before:absolute before:inset-x-0 before:-inset-y-3.5 hover:ring-4 hover:ring-ring/30 has-focus-visible:ring-4 has-focus-visible:ring-ring/60"
          />
        </SliderTrack>
      </SliderControl>
    </SliderRoot>
  )
}

export { Slider }
