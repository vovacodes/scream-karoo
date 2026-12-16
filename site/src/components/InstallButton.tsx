import { Wordmark } from "@/components/Wordmark"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownToLineIcon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { version } from "@/lib/release"

export function InstallButton({ href }: { href: string }) {
  return (
    <Button size="lg" asChild className="h-12 gap-3 px-6 text-base">
      <a href={href}>
        <span>Install <Wordmark /> <span className="text-secondary/75 group-hover/button:text-secondary/80">{`· v${version}`}</span></span>
        <HugeiconsIcon icon={ArrowDownToLineIcon} strokeWidth={2} aria-hidden />
      </a>
    </Button>
  )
}
