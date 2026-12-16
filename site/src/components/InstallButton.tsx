import { useEffect, useState } from "react"
import { Wordmark } from "@/components/Wordmark"
import { Button } from "@/components/ui/button"
import { downloadUrl } from "@/lib/release"

const shareData = { url: downloadUrl }

export function InstallButton() {
  const [canShare, setCanShare] = useState(false)

  useEffect(() => {
    setCanShare(typeof navigator.share === "function" && (navigator.canShare?.(shareData) ?? true))
  }, [])

  async function install() {
    try {
      await navigator.share(shareData)
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return
      window.location.hash = "manual-install"
    }
  }

  const label = <span>Install <Wordmark /></span>

  return (
    <Button size="lg" asChild className="h-12 grow px-3 text-base transition-colors min-[375px]:px-4 min-[390px]:px-6">
      {canShare
        ? <button type="button" onClick={install}>{label}</button>
        : <a href="#manual-install">{label}</a>}
    </Button>
  )
}
