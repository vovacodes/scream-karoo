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
        <p>Version {version} has been tested on Karoo 3 with an iPhone. Android phones are untested. Karoo 2 is unsupported.</p>
        <p>The optional ride field shows the song and artist. Set up the field and read lyrics while stopped.</p>
      </>
    ),
  },
  {
    id: "connection",
    question: "What if my phone won’t connect?",
    answer: (
      <>
        <p>Open Hammerhead Companion on your phone and check that your Karoo is connected. Play a song and check the media controls on your Karoo. On the <strong>Can’t connect</strong> screen, tap <strong>Try again</strong>.</p>
        <p>The Companion media connection uses an undocumented interface that can change with Karoo updates. If it’s unavailable, the player can reconnect to a previously paired iPhone over Bluetooth.</p>
        <p>To set this up manually, tap <strong>Connect via Bluetooth</strong> on the error screen. Allow Nearby devices and choose your iPhone. For a new pairing, tap <strong>Pair an iPhone</strong> if shown. In iPhone Bluetooth settings, tap the name on your Karoo and confirm the matching codes.</p>
        <p>The ride field uses Companion for song details. You can still tap <strong>Open <Wordmark /></strong> to launch the player when no song is shown.</p>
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
        <p>When you reopen <Wordmark />, it tries Companion first.</p>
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
        <p><Wordmark /> reads song details and playback position through Companion or a direct iPhone Bluetooth connection. Your music login stays on your phone.</p>
        <p>When Karoo requests the ride field, it uses Companion to show the title and artist. The field itself makes no lyric requests and adds nothing to your ride file.</p>
        <p><Wordmark /> sends the song title and artist to LRCLIB over an encrypted connection. It includes the album and track length when available. Hammerhead Companion can relay the request. Each request identifies <Wordmark /> by its app identifier, version and GitHub address.</p>
        <p><Wordmark /> saves your preferred text size and, for direct Bluetooth connections, your iPhone’s Bluetooth address on the Karoo. It keeps up to 24 results in memory and doesn’t save a listening history to disk.</p>
        <p>Close the player to stop lyric lookups. Remove the field from your ride profile to stop its separate connection.</p>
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
    function showLinkedAnswer() {
      const id = location.hash.slice(1)
      if (entries.some(entry => entry.id === id)) {
        setOpen(current => current.includes(id) ? current : [...current, id])
      }
    }
    showLinkedAnswer()
    window.addEventListener("hashchange", showLinkedAnswer)
    return () => window.removeEventListener("hashchange", showLinkedAnswer)
  }, [])

  return (
    <Accordion type="multiple" value={open} onValueChange={next => {
      const id = location.hash.slice(1)
      if (entries.some(entry => entry.id === id) && !next.includes(id)) {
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
