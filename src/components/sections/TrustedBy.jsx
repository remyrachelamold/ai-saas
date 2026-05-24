import { motion } from 'framer-motion'
import { TRUSTED_LOGOS } from '../../lib/constants'

export default function TrustedBy() {
  return (
    <section className="relative border-y border-white/[0.04] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-zinc-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by innovative teams worldwide
        </motion.p>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#030308] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#030308] to-transparent" />

          <motion.div
            className="flex gap-16"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="shrink-0 font-display text-xl font-semibold tracking-tight text-zinc-600 transition-colors hover:text-zinc-400 sm:text-2xl"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
