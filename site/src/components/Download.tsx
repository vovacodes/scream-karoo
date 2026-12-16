import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownToLineIcon } from "@hugeicons/core-free-icons"
import { InstallButton } from "@/components/InstallButton"
import { Button } from "@/components/ui/button"
import { downloadUrl, releaseUrl, version } from "@/lib/release"

export function Download() {
  return (
    <div className="mt-5 w-fit max-w-full">
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <InstallButton />
        <Button size="lg" variant="outline" asChild className="h-12 grow gap-1.5 px-3 sm:gap-2 sm:px-4">
          <a href={downloadUrl}>
            <span>Download APK <span className="text-muted-foreground">{`· v${version}`}</span></span>
            <HugeiconsIcon icon={ArrowDownToLineIcon} strokeWidth={2} aria-hidden />
          </a>
        </Button>
      </div>
      <div className="mt-1 flex items-center justify-center gap-5">
        <Button variant="link" asChild size="sm" className="px-0 text-muted-foreground">
          <a href={releaseUrl}>Release notes</a>
        </Button>
        <Button variant="link" asChild size="sm" className="px-0 text-muted-foreground">
          <a href={downloadUrl + ".sha256"}>SHA-256</a>
        </Button>
      </div>
    </div>
  )
}
