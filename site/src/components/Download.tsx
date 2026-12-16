import { useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownToLineIcon, Copy01Icon, Share08Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { apk, downloadUrl, releaseUrl } from "@/lib/release"

export function Download() {
  const [action, setAction] = useState<"share" | "copy" | "copied">()
  const [error, setError] = useState(false)

  useEffect(() => {
    if (typeof navigator.share === "function" && (navigator.canShare?.({ url: downloadUrl }) ?? true)) {
      setAction("share")
    } else if (navigator.clipboard) {
      setAction("copy")
    }
  }, [])

  useEffect(() => {
    if (action !== "copied") return
    const reset = setTimeout(() => setAction("copy"), 2500)
    return () => clearTimeout(reset)
  }, [action])

  async function shareLink() {
    setError(false)
    try {
      if (action === "share") await navigator.share({ url: downloadUrl })
      else {
        await navigator.clipboard.writeText(downloadUrl)
        setAction("copied")
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return
      if (action === "share" && navigator.clipboard) setAction("copy")
      else setError(true)
    }
  }

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <Button asChild size="lg" className="h-11">
          <a href={downloadUrl}>
            <HugeiconsIcon icon={ArrowDownToLineIcon} strokeWidth={2} aria-hidden />
            {apk}
          </a>
        </Button>
        {action && (
          <Button size="lg" variant="outline" onClick={shareLink} className="h-11" aria-live="polite">
            <HugeiconsIcon strokeWidth={2} aria-hidden icon={action === "share" ? Share08Icon : action === "copy" ? Copy01Icon : Tick02Icon} />
            {action === "share" ? "Share link" : action === "copy" ? "Copy link" : "Copied!"}
          </Button>
        )}
      </div>
      {error && <p role="status" className="mt-2 text-sm">Press and hold the APK button to share or copy the link.</p>}
      <div className="mt-1 flex items-center gap-4">
        <Button variant="link" asChild size="sm" className="px-0 text-muted-foreground">
          <a href={downloadUrl + ".sha256"}>SHA-256</a>
        </Button>
        <Button variant="link" asChild size="sm" className="px-0 text-muted-foreground">
          <a href={releaseUrl}>Release notes</a>
        </Button>
      </div>
    </div>
  )
}
