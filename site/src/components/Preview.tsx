import { useEffect, useRef, useState } from "react"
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
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(21)
  const [error, setError] = useState(false)

  useEffect(() => {
    const video = ref.current!
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const pauseOnReduce = () => { if (motion.matches) video.pause() }
    motion.addEventListener("change", pauseOnReduce)
    if (Number.isFinite(video.duration)) setDuration(video.duration)
    if (!motion.matches && !connection?.saveData) video.play().catch(() => setPlaying(false))
    return () => motion.removeEventListener("change", pauseOnReduce)
  }, [])

  function toggle() {
    const video = ref.current!
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }

  return (
    <figure id="preview" className="min-w-0">
      <p className="mb-3 text-center text-sm text-muted-foreground">Preview of Scream! 0.5</p>
      <div className="record">
        <div className="deck">
          <video ref={ref} muted playsInline loop preload="metadata" width="1080" height="1920"
            className="block aspect-[9/16] h-auto w-full cursor-pointer"
            poster="media/poster.jpg" src={movie}
            aria-label="Scream! offline demo in a Karoo 3 frame" aria-describedby="movie-description"
            onClick={toggle} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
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
          <Slider min={0} max={duration} step={0.1} value={[time]} className="h-10 min-w-0 flex-1"
            aria-label="Preview position" aria-valuetext={clock(time)}
            onValueChange={([next]) => {
              ref.current!.currentTime = next
              setTime(next)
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
