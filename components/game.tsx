import { Download, Gamepad2, Heart, ImageIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const screenshots: { src: string | null; alt: string }[] = [
  { src: '/screen1game.png', alt: 'Cherry\u2019s Homework gameplay screenshot 1' },
  { src: '/screen2game.png', alt: 'Cherry\u2019s Homework gameplay screenshot 2' },
  { src: '/screen3game.png', alt: 'Cherry\u2019s Homework gameplay screenshot 3' },
]

const DOWNLOAD_URL = '#'

export function Game() {
  return (
    <section id="game" className="px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            04 — The soft side
          </p>
        </Reveal>

        <Reveal>
          <div className="glass rounded-3xl p-8 sm:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  <Gamepad2 className="size-3.5" aria-hidden="true" />
                  Unity Game
                </div>
                <h3 className="font-sans text-4xl font-black uppercase tracking-tight sm:text-6xl">
                  Cherry&apos;s Homework
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  Proof that code isn't just for business logic. A raw, indie game built from scratch — dedicated to someone who lights up my dark mode.
                </p>
                <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Made with <Heart className="size-3.5 text-primary" aria-hidden="true" />
                  <span className="sr-only">love</span> and C#
                </p>
              </div>

              <a
                href={"https://drive.google.com/drive/folders/1CLjBsZtyQusgida3W_dlFnQNmrAtaaRH?usp=sharing"}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group inline-flex shrink-0 items-center gap-3 rounded-full px-7 py-4 font-mono text-sm uppercase tracking-widest transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Download className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
                Download
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {screenshots.map((shot) =>
                shot.src ? (
                  <div
                    key={shot.alt}
                    className="overflow-hidden rounded-2xl border border-border"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    key={shot.alt}
                    className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-border bg-secondary/50"
                  >
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <ImageIcon className="size-6" aria-hidden="true" />
                      <span className="font-mono text-xs uppercase tracking-widest">
                        Screenshot soon
                      </span>
                    </div>
                  </div>
                ),
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-border px-4 py-1.5">Unity</span>
              <span className="rounded-full border border-border px-4 py-1.5">C#</span>
              <span className="rounded-full border border-border px-4 py-1.5">Cute</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
