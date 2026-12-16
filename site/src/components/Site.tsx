import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownToLineIcon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { project, version, guide } from "@/lib/release"

function Brand({ header = false }: { header?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="Scream! home">
      <img className="brand-head" width="40" height="40" src="media/mark.svg" alt="" />
      {header ? (
        <img className="brand-wordmark" width="100" height="26" src="media/wordmark.svg" alt="Scream!" />
      ) : "Scream!"}
    </a>
  )
}

export function Header() {
  return (
    <header className="flex min-h-18 items-center justify-between sm:min-h-20">
      <Brand header />
      <nav aria-label="Main" className="flex items-center sm:gap-1">
        <Button variant="ghost" asChild className="px-2 sm:px-4">
          <a href="#install">Install</a>
        </Button>
        <Button variant="ghost" asChild className="px-2 sm:px-4">
          <a href="#faq">Help</a>
        </Button>
        <Button variant="ghost" asChild className="px-2 sm:px-4">
          <a href={project}>
            GitHub
            <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} aria-hidden />
          </a>
        </Button>
      </nav>
    </header>
  )
}

export function Introduction() {
  return (
    <div className="text-center min-[840px]:text-left">
      <h1 className="font-heading text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-[clamp(2.25rem,3.55vw,3rem)]">
        <img className="logo" src="media/scream.svg" alt="Scream!" width="1385" height="992" />
        Karaoke for your Karoo.
      </h1>
      <p className="mx-auto mt-3 max-w-[22em] text-lg leading-snug text-balance text-muted-foreground min-[840px]:mx-0 lg:text-xl">
        Play a song on your iPhone. Follow the lyrics on your Karoo 3.
      </p>
      <div className="mt-6 lg:mt-8">
        <Button size="lg" asChild className="h-12 gap-3 px-6 text-base">
          <a href="#install">
            <span>Install Scream! <span className="text-secondary/75 group-hover/button:text-secondary/80">{`· v${version}`}</span></span>
            <HugeiconsIcon icon={ArrowDownToLineIcon} strokeWidth={2} aria-hidden />
          </a>
        </Button>
      </div>
    </div>
  )
}

export function Guide() {
  return (
    <Button size="lg" variant="outline" asChild className="mt-5">
      <a href={guide}>
        Hammerhead's guide
        <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} aria-hidden />
      </a>
    </Button>
  )
}

export function Footer() {
  const links = [
    ["Releases", project + "/releases"],
    ["Screenshots", project + "#screenshots"],
    ["Privacy", "#privacy"],
    ["Support", project + "/issues"],
  ]
  return (
    <footer className="flex flex-wrap items-center justify-between gap-6 py-10 sm:py-12">
      <div>
        <Brand />
        <p className="mt-1 text-sm text-muted-foreground">Made in Amsterdam</p>
      </div>
      <nav aria-label="More" className="-mx-2 flex flex-wrap sm:-mx-3">
        {links.map(([label, url]) => (
          <Button key={label} variant="ghost" size="sm" asChild className="px-2 sm:px-3">
            <a href={url}>{label}</a>
          </Button>
        ))}
      </nav>
      <p className="w-full text-sm leading-relaxed text-pretty text-muted-foreground">
        <a className="underline underline-offset-4 hover:text-foreground" href="https://github.com/vovacodes">vovacodes</a> built Scream! independently of Hammerhead, Spotify and Apple. Copyright holders retain the rights to their lyrics.
      </p>
    </footer>
  )
}
