import { useEffect, useRef, useState } from "react"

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
        From the rider’s view, the Karoo shows a silent demo of Last Ferry. Lyrics scroll as the current line turns white. Tapping Aa makes the lyrics larger.
      </figcaption>
      {error && <p className="text-center text-sm text-muted-foreground" role="status">Preview unavailable</p>}
    </figure>
  )
}
