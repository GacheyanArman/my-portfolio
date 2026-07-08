import { Reveal } from '@/components/reveal'

const skills = ['Next.js', 'TypeScript', 'React', 'Node.js', 'Git', 'JavaScript']

function MarqueeRow() {
  return (
    <>
      {skills.map((skill) => (
        <span key={skill} className="flex shrink-0 items-center gap-8 sm:gap-12">
          <span className="font-sans text-5xl font-black uppercase tracking-tighter sm:text-7xl">
            {skill}
          </span>
          <span aria-hidden="true" className="text-3xl text-primary sm:text-5xl">
            ✳
          </span>
        </span>
      ))}
    </>
  )
}

export function Stack() {
  return (
    <section id="stack" className="overflow-hidden py-20 sm:py-28">
      <Reveal className="px-4 sm:px-8">
        <p className="mx-auto mb-12 max-w-6xl font-mono text-xs uppercase tracking-[0.3em] text-primary">
          02 — Weapons of choice
        </p>
      </Reveal>

      <div className="glass border-x-0 py-8 sm:py-10" aria-label="Skills: Next.js, TypeScript, React, Node.js, Git, JavaScript">
        <div className="animate-marquee flex w-max items-center gap-8 sm:gap-12">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>

      <Reveal className="px-4 sm:px-8">
        <p className="mx-auto mt-10 max-w-6xl font-mono text-sm text-muted-foreground">
          No frameworks-of-the-week. Just tools I actually master.
        </p>
      </Reveal>
    </section>
  )
}
