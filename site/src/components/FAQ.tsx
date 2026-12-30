import { Wordmark } from "@/components/Wordmark"
import { useEffect, useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { project, version } from "@/lib/release"

const entries = [
  {
    id: "requirements",
    question: "What do I need?",
    answer: (
      <>
        <p>A Karoo 3, an iPhone and Hammerhead Companion. <Wordmark /> runs on your Karoo, so you won’t need another phone app.</p>
        <p>Version {version} doesn’t support Karoo 2. Android phones haven’t been tested yet.</p>
      </>
    ),
  },
  {
    id: "music",
    question: "Do I need Spotify?",
    answer: (
      <p>Nope. Play a song in your usual music app. If your Karoo’s media player shows the title and artist, <Wordmark /> can look up the lyrics. No extra sign-in needed.</p>
    ),
  },
  {
    id: "connection",
    question: "What if my phone won’t connect?",
    answer: (
      <>
        <p>Check that your Karoo is connected in Hammerhead Companion. Play a song on your iPhone and look for it in your Karoo’s Control Center.</p>
        <p>Go back to <Wordmark /> and tap <strong>Try again</strong> on the <strong>Can’t connect</strong> screen.</p>
        <p>Still stuck? Tap <strong>Connect via Bluetooth</strong>, allow <strong>Nearby devices</strong> and choose your iPhone.</p>
        <p>If your iPhone isn’t listed, tap <strong>Pair an iPhone</strong>. On your iPhone, open <strong>Settings</strong> → <strong>Bluetooth</strong> and tap the name shown on your Karoo. If the codes match, confirm on both devices.</p>
        <p><Wordmark /> tries Companion first. A Karoo update can change how Companion shares song details. If that happens, the player can switch to a previously paired iPhone.</p>
      </>
    ),
  },
  {
    id: "ride",
    question: <span>Why does the ride field say “Open <Wordmark />”?</span>,
    answer: (
      <>
        <p>The ride field needs Companion to show the title and artist. Check your connection in Hammerhead Companion and start a song on your iPhone.</p>
        <p>Direct Bluetooth works only in the full player. While stopped, tap <strong>Open <Wordmark /></strong> in the field to see the lyrics.</p>
      </>
    ),
  },
  {
    id: "track-power",
    question: "How does Track Power work?",
    answer: (
      <>
        <p>Record a ride with a power meter and play a song. <strong>AVG</strong> shows your average watts for that play, including coasting. <strong>PEAK</strong> shows your best one-second average. A trophy marks your previous best for that track. The live peak turns amber as you approach your record and green when you beat it.</p>
        <p>A play needs at least 30 measured seconds and 80% of the track at normal speed to count. Pauses and missing readings don’t count toward coverage. Skipping or seeking can disqualify a play. You can set a record even when lyrics are missing.</p>
        <p>While stopped, tap the gear on the welcome screen and open <strong>Power history</strong> to review your rides. Turn off <strong>Show in lyrics</strong> to hide watts in the player, or turn off <strong>Track Power</strong> to stop recording them.</p>
        <p>Want to see it without riding? <strong>Try demo</strong> uses simulated watts and leaves your history untouched.</p>
      </>
    ),
  },
  {
    id: "offline",
    question: "Do I need Wi-Fi on a ride?",
    answer: (
      <>
        <p>No. After installation, <Wordmark /> can use your iPhone’s internet connection through Companion to find lyrics.</p>
        <p>No signal? Tap <strong>Try demo</strong> on the welcome screen. You’ll see the lyrics scroll without sound.</p>
      </>
    ),
  },
  {
    id: "playback",
    question: "How do I use the player?",
    answer: (
      <>
        <p>Use the buttons below the lyrics to pause, resume or skip a song. Tap <strong>Aa</strong> to change the text size.</p>
        <p>Swipe to read ahead. For synced lyrics, tap the words or wait a few seconds to jump back to the current line.</p>
      </>
    ),
  },
  {
    id: "lyrics",
    question: "Why aren’t the lyrics scrolling?",
    answer: (
      <p>Some songs come with lyrics but no timing information. If you see <strong>Swipe to scroll lyrics</strong>, swipe up to follow along.</p>
    ),
  },
  {
    id: "missing-lyrics",
    question: "Why can’t I see any lyrics?",
    answer: (
      <>
        <p>Seeing <strong>No lyrics found</strong>? <a href="https://lrclib.net/">LRCLIB</a>, the library <Wordmark /> uses for lyrics, may not have this recording. Try another version of the song.</p>
        <p>If you see <strong>Check Wi-Fi or Karoo Companion</strong>, check that your iPhone is online and connected through Companion. You can also use Wi-Fi on your Karoo. Tap the message to try again.</p>
      </>
    ),
  },
  {
    id: "updates",
    question: "How do I install updates?",
    answer: (
      <>
        <p>Connect your Karoo to Wi-Fi and follow the <a href="#install">installation steps</a> again. No need to uninstall first.</p>
        <p>Installed from a GitHub link? You can also check for updates in the app details on your Karoo.</p>
      </>
    ),
  },
  {
    id: "privacy",
    question: <span>What data does <Wordmark /> share?</span>,
    answer: (
      <>
        <p>Your music login stays on your phone. <Wordmark /> reads what’s playing and where you are in the song through Companion or a direct Bluetooth connection.</p>
        <p><strong>On your ride screen</strong>, Companion supplies the title and artist. Neither ride field looks up lyrics or writes to your ride file.</p>
        <p><strong>In the player</strong>, <Wordmark /> sends the title and artist to LRCLIB to find lyrics. It includes the album and song length when available. Each request is encrypted and includes the app ID, version and GitHub address. Companion can pass the request along.</p>
        <p>Close the player to stop lyric lookups. It keeps up to 24 results in memory. Your Karoo saves your text size, Track Power preferences and, if you connect directly, your iPhone’s Bluetooth address.</p>
        <p><strong>Track Power</strong> is on by default. During rides it can follow Companion playback even when the player is closed and no field is visible. Direct Bluetooth contributes only while the player is open.</p>
        <p>For each qualifying play, your Karoo stores the song details, date, time, ride, play order, measured time, average and peak watts, and where the peak occurred. These records stay on the device. Track Power saves no raw power trace or location.</p>
        <p>Turn off <strong>Settings → Track Power</strong> to stop collection. Saved efforts remain even if you discard the ride. While stopped, use <strong>Settings → Power history → All time → Clear power history</strong> to delete them.</p>
        <p><a href="https://lrclib.net/privacy">LRCLIB privacy policy</a> · <a href="https://lrclib.net/developers/authorizations/nsegmDnQU1AG91B9DqAtjW9PD2Z4Mh73_BgaL6U2ldI">LRCLIB authorization</a></p>
      </>
    ),
  },
  {
    id: "help",
    question: "How do I report a problem?",
    answer: (
      <>
        <p><a href={project + "/issues"}>Open a GitHub issue</a> and describe what you did and what happened. Include your <Wordmark /> version and your Karoo software version.</p>
        <p>Reports are public, so leave out personal details and Bluetooth addresses.</p>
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
