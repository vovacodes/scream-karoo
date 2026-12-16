import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon, PauseIcon, PlayIcon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

const movie = "media/scream-karoo.mp4"
function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0")
}

export function Preview() {
  const ref = useRef<HTMLVideoElement>(null)
  const drag = useRef<{ pointerId: number, resume: boolean } | null>(null)
  const pendingTime = useRef<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(21)
  const [error, setError] = useState(false)

  useEffect(() => {
    const video = ref.current!
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const pauseOnReduce = () => {
      if (!motion.matches) return
      if (drag.current) drag.current.resume = false
      video.pause()
    }
    // A touch can finish outside the rail or lose capture as Safari retargets it.
    const endDrag = (event: PointerEvent | FocusEvent) => {
      const active = drag.current
      if (!active || ("pointerId" in event && active.pointerId !== event.pointerId)) return
      drag.current = null
      if (active.resume) video.play().catch(() => setPlaying(false))
    }
    window.addEventListener("pointerup", endDrag)
    window.addEventListener("pointercancel", endDrag)
    window.addEventListener("blur", endDrag)
    motion.addEventListener("change", pauseOnReduce)
    if (Number.isFinite(video.duration)) setDuration(video.duration)
    if (!motion.matches && !connection?.saveData) video.play().catch(() => setPlaying(false))
    return () => {
      window.removeEventListener("pointerup", endDrag)
      window.removeEventListener("pointercancel", endDrag)
      window.removeEventListener("blur", endDrag)
      motion.removeEventListener("change", pauseOnReduce)
    }
  }, [])

  function toggle() {
    const video = ref.current!
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }

  // Keep the thumb under the pointer while the decoder catches up. Only the
  // latest requested frame matters during a quick drag or before metadata loads.
  function flushSeek() {
    const video = ref.current!
    if (pendingTime.current === null || !Number.isFinite(video.duration) || video.seeking) return
    const next = pendingTime.current
    pendingTime.current = null
    // At the exact end WebKit loops to zero even while paused. Stop on the last frame.
    video.currentTime = Math.min(next, Math.max(0, video.duration - 1 / 30))
  }

  function beginDrag(event: ReactPointerEvent) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    const video = ref.current!
    drag.current = { pointerId: event.pointerId, resume: !video.paused }
    video.pause()
  }

  return (
    <figure id="preview" className="min-w-0">
      <div className="record">
        <div className="deck">
          <video ref={ref} muted playsInline loop preload="metadata" width="1080" height="1920"
            className="block aspect-[9/16] h-auto w-full cursor-pointer"
            poster="media/poster.jpg" src={movie}
            aria-label="Scream! offline demo in a Karoo 3 frame" aria-describedby="movie-description"
            onClick={toggle} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={e => {
              if (!drag.current && pendingTime.current === null && !e.currentTarget.seeking) {
                setTime(e.currentTarget.currentTime)
              }
            }}
            onLoadedMetadata={e => {
              setDuration(e.currentTarget.duration)
              flushSeek()
            }}
            onSeeked={flushSeek}
            onError={() => setError(true)}
          />
        </div>
      </div>
      <figcaption className="mx-auto mt-3 flex max-w-sm items-center justify-center gap-3 text-sm text-muted-foreground tabular-nums">
        <span id="movie-description" className="sr-only">The welcome screen opens the silent demo of Last Ferry. Lyrics scroll as the current line turns white. Tapping Aa makes the lyrics larger.</span>
        {error ? <span role="status">Preview unavailable</span> : <>
          <Button size="icon-lg" variant="outline" aria-label={playing ? "Pause preview" : "Play preview"} onClick={toggle}>
            <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} strokeWidth={2} aria-hidden />
          </Button>
          <span aria-hidden>{clock(time)}</span>
          <Slider min={0} max={Math.round(duration * 10) / 10} step={0.1} value={time} className="flex-1"
            aria-label="Preview position" format={clock}
            onPointerDownCapture={beginDrag}
            onValueChange={next => {
              setTime(next)
              pendingTime.current = next
              flushSeek()
            }}
          />
        </>}
        <Button size="sm" variant="ghost" asChild className="gap-1 px-1.5">
          <a href={movie} aria-label="Open full preview video">
            {clock(Math.round(duration))}
            <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} aria-hidden />
          </a>
        </Button>
      </figcaption>
    </figure>
  )
}
