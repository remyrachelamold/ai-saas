import { motion } from 'framer-motion'
import { Sparkles, Share2, Code2, Users, PlayCircle } from 'lucide-react'
import { FOOTER_LINKS } from '../../lib/constants'

const social = [
  { icon: Share2, href: '#', label: 'Social' },
  { icon: Code2, href: '#', label: 'GitHub' },
  { icon: Users, href: '#', label: 'LinkedIn' },
  { icon: PlayCircle, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-black/40 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Nova<span className="text-violet-400">Mind</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              The intelligent platform that automates workflows, surfaces insights,
              and scales your team with AI.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-zinc-400 transition-colors hover:border-violet-500/30 hover:text-white"
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {title}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} NovaMind. All rights reserved.
          </p>
          <p className="text-sm text-zinc-600">
            Built for the future of work.
          </p>
        </div>
      </div>
    </footer>
  )
}
