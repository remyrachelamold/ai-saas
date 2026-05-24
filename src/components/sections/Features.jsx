import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import FadeIn from '../ui/FadeIn'
import { FEATURES } from '../../lib/constants'

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Features"
          title="Everything you need to ship faster"
          subtitle="A complete AI toolkit designed for modern teams—from automation to analytics, all in one beautiful platform."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = Icons[feature.icon]
            return (
              <FadeIn key={feature.title} delay={index * 0.1}>
                <motion.article
                  className="group relative h-full overflow-hidden rounded-2xl glass p-8 transition-all duration-500 hover:border-violet-500/30 hover:bg-white/[0.05]"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  <div className="relative">
                    <motion.div
                      className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 ${feature.iconColor}`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="h-7 w-7" />
                    </motion.div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                      {feature.description}
                    </p>
                    <motion.span
                      className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-violet-400 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      Learn more
                      <Icons.ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </div>
                </motion.article>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
