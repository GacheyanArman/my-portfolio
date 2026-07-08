import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const socials = [
  { label: 'GitHub', href: 'https://github.com/GacheyanArman' },
  { label: 'Instagram', href: 'https://www.instagram.com/armangacheyan/' },
  { label: 'X / Twitter', href: 'https://x.com/Daniljgtz' },
]

export function Footer() {
  return (
    <footer id="contact" className="px-4 pb-10 pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            04 — Say hi
          </p>
        </Reveal>

        <Reveal>
          <h2 className="text-balance font-sans text-[13vw] font-black uppercase leading-[0.85] tracking-tighter sm:text-[9vw] lg:text-9xl">
            Let&apos;s build
            <br />
            <span className="text-stroke">something loud</span>
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <ul className="mt-14 grid gap-4 sm:grid-cols-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center justify-between rounded-2xl px-6 py-5 font-mono text-sm uppercase tracking-widest transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {social.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:flex-row sm:items-center">
            <p>Arman Gacheyan — {new Date().getFullYear()}</p>
            <p>
              Built with Next.js + TypeScript. <span className="text-primary">Obviously.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
