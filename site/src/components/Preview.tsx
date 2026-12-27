import { useEffect, useRef, useState } from "react"
import { project } from "@/lib/release"

export function Preview() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const video = ref.current!
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const pauseOnReduce = () => {
      if (motion.matches) video.pause()
    }
    motion.addEventListener("change", pauseOnReduce)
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
      <button type="button" className="ride block" onClick={toggle} disabled={error}
        aria-label={playing ? "Pause preview" : "Play preview"} aria-describedby="movie-description">
        <video ref={ref} muted playsInline loop preload="metadata" width="960" height="1200"
          className="block h-auto w-full" aria-hidden="true"
          poster="media/scream-ride.jpg" src="media/scream-ride.mp4"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setError(true)}
        />
      </button>
      <figcaption id="movie-description" className="sr-only">
        In this silent preview, a handlebar-mounted Karoo shows the lyrics to “Last Ferry.” The current line turns white as the words scroll. Tapping Aa makes the text bigger. Track Power shows simulated average and peak watts below the lyrics.
      </figcaption>
      {error && <p className="text-center text-sm text-muted-foreground" role="status">The preview couldn’t load. <a className="underline" href={project + "#screenshots"}>See screenshots</a></p>}
    </figure>
  )
}
