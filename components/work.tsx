import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Work() {
  return (
    <section id="work" className="px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            03 — Proof, not promises
          </p>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal>
            <a
              href="https://mediaportal.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass group block rounded-3xl p-8 transition-transform hover:-translate-y-1 sm:p-12"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-sans text-4xl font-black uppercase tracking-tight sm:text-6xl">
                    Media Portal
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                    A hyper-optimized, Twitter-inspired media portal built to shatter boring college thesis standards. 
                    My first project.
                  </p>
                </div>
                <span className="glass flex size-14 shrink-0 items-center justify-center rounded-full transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
                  <span className="sr-only">Open project in a new tab</span>
                </span>
              </div>
              <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <span className="rounded-full border border-border px-4 py-1.5">Node.Js</span>
                <span className="rounded-full border border-border px-4 py-1.5">Javascript</span>
                <span className="rounded-full border border-border px-4 py-1.5">Live</span>
              </div>
            </a>
          </Reveal>

          <Reveal>
            <a
              href="https://badalyan.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass group block rounded-3xl p-8 transition-transform hover:-translate-y-1 sm:p-12"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-sans text-4xl font-black uppercase tracking-tight sm:text-6xl">
                    Badalyan
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                    A production-ready web application built end-to-end — from
                    database schema to pixel-level UI. Clean architecture,
                    type-safe throughout, deployed and live.
                  </p>
                </div>
                <span className="glass flex size-14 shrink-0 items-center justify-center rounded-full transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
                  <span className="sr-only">Open project in a new tab</span>
                </span>
              </div>
              <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <span className="rounded-full border border-border px-4 py-1.5">Next.js</span>
                <span className="rounded-full border border-border px-4 py-1.5">TypeScript</span>
                <span className="rounded-full border border-border px-4 py-1.5">Live</span>
              </div>
            </a>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            More is coming. I ship faster than this page updates.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
