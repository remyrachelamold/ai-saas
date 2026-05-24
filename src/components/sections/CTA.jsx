import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import FadeIn from '../ui/FadeIn'

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32">
      <FadeIn>
        <motion.div
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-fuchsia-600/20" />
          <div className="absolute inset-0 glass" />
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-violet-500/30 blur-[80px]" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-blue-500/20 blur-[80px]" />

          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to transform your workflow?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Join 10,000+ teams already using NovaMind. Start your free trial today—no
              credit card required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="#pricing">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" href="#">
                Talk to Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </FadeIn>
    </section>
  )
}
