import { Reveal } from '@/components/reveal'

export function About() {
  return (
    <section id="about" className="px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            01 — Who am I
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <h2 className="text-pretty font-sans text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl">
              Quiet on the outside.
              <br />
              <span className="text-primary">Burning</span> on the inside.
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <div className="glass flex h-full flex-col justify-between gap-8 rounded-3xl p-7">
              <p className="text-pretty leading-relaxed text-muted-foreground">
                I am a Full-Stack Developer. My passion for development stems
                from the ability to transform complex logic into
                production-ready web applications that solve real-world
                problems. I specialize in building clean, scalable systems
                using Next.js, TypeScript, and Prisma, with a strong focus on
                clean architecture and performance.
              </p>
              <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6 font-mono text-xs">
                <div>
                  <dt className="uppercase tracking-widest text-muted-foreground">Age</dt>
                  <dd className="mt-1 text-2xl font-bold text-foreground">19</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-muted-foreground">Status</dt>
                  <dd className="mt-1 text-2xl font-bold text-foreground">Student</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-muted-foreground">Mode</dt>
                  <dd className="mt-1 text-2xl font-bold text-primary">Cooking</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
