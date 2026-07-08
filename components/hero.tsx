import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-4 pt-24 sm:px-8"
    >
      {/* Ambient accent blob behind glass */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="mx-auto w-full max-w-6xl">
        <p className="animate-rise mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Arman Gacheyan — Full-Stack Developer, 19
        </p>

        <h1 className="animate-rise text-balance font-sans text-[17vw] font-black uppercase leading-[0.85] tracking-tighter sm:text-[13vw] lg:text-[10rem]">
          <span className="block" style={{ animationDelay: '100ms' }}>
            Fuck it<span className="text-primary">!</span>
          </span>
        </h1>

        <div className="animate-rise mt-6 flex flex-col gap-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between" style={{ animationDelay: '250ms' }}>
          <h2 className="text-stroke font-sans text-[9vw] font-black uppercase leading-[0.9] tracking-tighter sm:text-[6vw] lg:text-7xl">
            Did I catch
            <br />
            your attention?
          </h2>
          <div className="glass max-w-xs rounded-3xl p-5">
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Good. Now that you&apos;re here — let me show you what a student who
              actually loves this craft can build.
            </p>
          </div>
        </div>

        <div className="animate-rise mt-16 flex items-center gap-3" style={{ animationDelay: '400ms' }}>
          <a
            href="#about"
            className="glass group flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Scroll if you dare
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
