import { ThemeToggle } from '@/components/theme-toggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#work', label: 'Work' },
  { href: '#game', label: 'Game' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className="glass flex w-full max-w-3xl items-center justify-between rounded-full py-2 pl-5 pr-2"
      >
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          chArman
        </a>
        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  )
}
