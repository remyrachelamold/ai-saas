import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import FadeIn from '../ui/FadeIn'
import { TESTIMONIALS } from '../../lib/constants'

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="Loved by teams everywhere"
          subtitle="See why thousands of companies trust NovaMind to power their operations."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <FadeIn key={item.author} delay={index * 0.1}>
              <motion.blockquote
                className="glass group relative flex h-full flex-col rounded-2xl p-8 transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.05]"
                whileHover={{ y: -4 }}
              >
                <Quote className="mb-4 h-8 w-8 text-violet-500/40 transition-colors group-hover:text-violet-400/60" />
                <p className="flex-1 text-zinc-300 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-6 flex items-center gap-4 border-t border-white/[0.06] pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-600 font-display text-sm font-bold text-white">
                    {item.avatar}
                  </div>
                  <div>
                    <cite className="not-italic font-semibold text-white">{item.author}</cite>
                    <p className="text-sm text-zinc-500">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
