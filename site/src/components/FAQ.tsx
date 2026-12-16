import { Wordmark } from "@/components/Wordmark"
import { useEffect, useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { project, version } from "@/lib/release"

const entries = [
  {
    id: "requirements",
    question: "Which devices can I use?",
    answer: (
      <>
        <p>You need a Karoo 3 and an iPhone. Version {version} doesn't support Karoo 2 or Android phones.</p>
        <p><Wordmark /> opens in its own window, separate from your ride data. Set it up and read lyrics while stopped.</p>
      </>
    ),
  },
  {
    id: "offline",
    question: <span>Can I use <Wordmark /> offline?</span>,
    answer: (
      <>
        <p>Tap <strong>Try demo</strong> to see how the lyrics scroll. The demo uses original lyrics and plays no audio.</p>
        <p>To look up a song, connect your Karoo to Wi-Fi or use your iPhone's internet connection through Hammerhead Companion.</p>
      </>
    ),
  },
  {
    id: "playback",
    question: "How do I control playback?",
    answer: (
      <>
        <p>Use the buttons below the lyrics to pause, resume or skip tracks. Tap <strong>Aa</strong> to change the text size.</p>
        <p>Drag the lyrics to read ahead. Tap them to return to the current line.</p>
        <p>When you reopen <Wordmark />, it tries to reconnect to the last iPhone you used.</p>
      </>
    ),
  },
  {
    id: "lyrics",
    question: "Why don't the lyrics scroll?",
    answer: (
      <>
        <p>Check your Karoo's internet connection. Look for the song title and artist on your iPhone's lock screen. <Wordmark /> uses those details to find the song in <a href="https://lrclib.net/">LRCLIB</a>.</p>
        <p>LRCLIB doesn't have lyrics for every recording. If the lyrics have no timestamps, scroll by hand.</p>
      </>
    ),
  },
  {
    id: "updates",
    question: "How do I install updates?",
    answer: (
      <>
        <p>If you installed <Wordmark /> through a GitHub link, open the app details on your Karoo to check for updates. You can also share the latest app link from <a href={project + "/releases"}>GitHub Releases</a> with Hammerhead Companion.</p>
      </>
    ),
  },
  {
    id: "privacy",
    question: <span>What data does <Wordmark /> share?</span>,
    answer: (
      <>
        <p>While the player is open, <Wordmark /> reads the song details and playback position from your iPhone over Bluetooth. Your music login stays on your iPhone.</p>
        <p><Wordmark /> sends the song title and artist to LRCLIB over an encrypted connection. It includes the album and track length when available. Hammerhead Companion can relay the request. Each request identifies <Wordmark /> by its app identifier, version and GitHub address.</p>
        <p><Wordmark /> saves your iPhone's Bluetooth address and your preferred text size on the Karoo. It keeps up to 24 results in memory while it runs. It doesn't save your listening history to disk.</p>
        <p>Close the player to stop sharing song details.</p>
        <p><a href="https://lrclib.net/privacy">LRCLIB privacy policy</a> · <a href="https://lrclib.net/developers/authorizations/nsegmDnQU1AG91B9DqAtjW9PD2Z4Mh73_BgaL6U2ldI">LRCLIB authorization</a></p>
      </>
    ),
  },
  {
    id: "help",
    question: "How do I report a problem?",
    answer: (
      <>
        <p><a href={project + "/issues"}>Open a GitHub issue</a>. Include your <Wordmark /> version, your Karoo software version and the steps that led to the problem. Anyone can read the report, so leave out personal details and Bluetooth addresses.</p>
      </>
    ),
  },
]

export function FAQ() {
  const [open, setOpen] = useState<string[]>([])

  useEffect(() => {
    function showPrivacy() {
      if (location.hash === "#privacy") {
        setOpen(current => current.includes("privacy") ? current : [...current, "privacy"])
      }
    }
    showPrivacy()
    window.addEventListener("hashchange", showPrivacy)
    return () => window.removeEventListener("hashchange", showPrivacy)
  }, [])

  return (
    <Accordion type="multiple" value={open} onValueChange={next => {
      if (location.hash === "#privacy" && !next.includes("privacy")) {
        history.replaceState(null, "", location.pathname + location.search + "#faq")
      }
      setOpen(next)
    }}>
      {entries.map(({ id, question, answer }) => (
        <AccordionItem key={id} id={id} value={id}>
          <AccordionTrigger className="items-center p-5 text-base">{question}</AccordionTrigger>
          <AccordionContent className="px-1 pb-5 text-base leading-relaxed text-muted-foreground [&_a]:text-foreground [&_strong]:text-foreground">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

// Keep the installation help and data disclosure readable without JavaScript.
export function StaticFAQ() {
  return entries.map(({id, question, answer}) => (
    <details className="border-b py-4" key={id}>
      <summary className="font-medium">{question}</summary>
      <div className="space-y-3 pt-3 text-muted-foreground [&_a]:underline">{answer}</div>
    </details>
  ))
}
