import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap } from 'lucide-react'
import Button from '../ui/Button'
import AnimatedBackground from '../ui/AnimatedBackground'

function DashboardMockup() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88]

  return (
    <motion.div
      className="gradient-border relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl glow-purple"
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
    >
      <div className="glass-strong overflow-hidden rounded-2xl">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="mx-auto flex-1 max-w-xs rounded-lg bg-white/5 px-4 py-1.5 text-center text-xs text-zinc-500">
            app.novamind.io/dashboard
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
          <div className="space-y-3 sm:col-span-2">
            <div className="flex gap-3">
              {[
                { label: 'Revenue', value: '$124.5k', change: '+12.4%', icon: TrendingUp },
                { label: 'Active Users', value: '8,429', change: '+8.2%', icon: Users },
                { label: 'Automations', value: '1,247', change: '+24%', icon: Zap },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass flex-1 rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                >
                  <stat.icon className="mb-2 h-4 w-4 text-violet-400" />
                  <p className="text-[10px] text-zinc-500 sm:text-xs">{stat.label}</p>
                  <p className="font-display text-sm font-bold text-white sm:text-lg">
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-emerald-400 sm:text-xs">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="glass rounded-xl p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">Performance</span>
                <span className="text-xs text-violet-400">Live</span>
              </div>
              <div className="flex h-24 items-end justify-between gap-1 sm:h-32">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-full max-w-[20px] rounded-t bg-gradient-to-t from-violet-600 to-blue-500"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">AI Assistant</p>
                <p className="text-[10px] text-emerald-400">Online</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg bg-white/5 p-2 text-[10px] text-zinc-400 sm:text-xs">
                Analyze Q4 sales trends and suggest optimizations.
              </div>
              <div className="rounded-lg bg-violet-500/20 p-2 text-[10px] text-violet-100 sm:text-xs">
                Found 3 bottlenecks in your checkout flow. Revenue could increase
                18% with automated follow-ups.
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <div className="h-8 flex-1 rounded-lg bg-white/5" />
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
                <ArrowRight className="h-3 w-3 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/20 via-transparent to-transparent opacity-60" />
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <AnimatedBackground />

      <motion.div style={{ y, opacity }} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-200"
          >
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span>Powered by next-gen AI models</span>
            <span className="rounded-full bg-violet-500/30 px-2 py-0.5 text-xs font-medium text-violet-100">
              New
            </span>
          </motion.div>

          <motion.h1
            className="font-display mx-auto max-w-5xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="gradient-text">Intelligence</span>
            <br />
            <span className="text-white">that scales with you</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Automate workflows, unlock predictive analytics, and deploy AI agents
            that work 24/7—so your team can focus on what matters most.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <Button href="#pricing">
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" href="#dashboard">
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </motion.div>

          <motion.p
            className="mt-6 text-sm text-zinc-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            No credit card required · 14-day Pro trial · Cancel anytime
          </motion.p>
        </div>

        <motion.div
          className="mt-16 sm:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <DashboardMockup />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
