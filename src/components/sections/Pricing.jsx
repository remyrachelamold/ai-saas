import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import Button from '../ui/Button'
import FadeIn from '../ui/FadeIn'
import { PRICING_PLANS } from '../../lib/constants'

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/20 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Pricing"
          title="Simple, transparent pricing"
          subtitle="Start free and scale as you grow. No hidden fees, no surprises."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.1}>
              <motion.article
                className={`relative flex h-full flex-col rounded-2xl p-8 transition-all duration-500 ${
                  plan.highlighted
                    ? 'gradient-border glow-purple bg-gradient-to-b from-violet-500/10 to-transparent'
                    : 'glass hover:border-white/20'
                }`}
                whileHover={{ y: plan.highlighted ? -6 : -4 }}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-zinc-500">{plan.period}</span>
                    )}
                  </div>
                </div>

                <ul className="mt-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    href="#"
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
