import { motion } from 'framer-motion'
import {
  Activity,
  Bell,
  MessageSquare,
  MoreHorizontal,
  Search,
  Settings,
  Sparkles,
} from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import FadeIn from '../ui/FadeIn'

const chartPoints = '0,80 40,60 80,70 120,40 160,50 200,20 240,35 280,10 320,25 360,5'

function MetricCard({ label, value, change, positive }) {
  return (
    <div className="glass rounded-xl p-4 transition-all hover:bg-white/[0.06]">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-white">{value}</p>
      <p className={`mt-1 text-xs ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
        {change}
      </p>
    </div>
  )
}

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Dashboard"
          title="Your command center for AI operations"
          subtitle="Monitor automations, chat with your AI assistant, and track KPIs—all from a single, stunning interface."
        />

        <FadeIn>
          <motion.div
            className="gradient-border overflow-hidden rounded-2xl glow-blue"
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.4 }}
          >
            <div className="glass-strong overflow-hidden rounded-2xl">
              <div className="flex flex-col border-b border-white/[0.06] sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4 p-4 sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white">Operations Hub</h3>
                    <p className="text-xs text-zinc-500">Last updated 2 min ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 border-t border-white/[0.06] p-4 sm:border-t-0 sm:pr-6">
                  <div className="flex flex-1 items-center gap-2 rounded-lg bg-white/5 px-3 py-2 sm:w-48">
                    <Search className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm text-zinc-600">Search...</span>
                  </div>
                  <button
                    type="button"
                    className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Bell className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Settings className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-4 p-4 sm:grid-cols-4 sm:p-6">
                <MetricCard label="Total Revenue" value="$284.2k" change="+18.2% vs last month" positive />
                <MetricCard label="AI Tasks Run" value="12,847" change="+32% this week" positive />
                <MetricCard label="Avg Response" value="1.2s" change="-0.4s improvement" positive />
                <MetricCard label="Success Rate" value="99.7%" change="+0.2%" positive />
              </div>

              <div className="grid gap-4 p-4 pt-0 sm:grid-cols-3 sm:p-6 sm:pt-0">
                <div className="glass sm:col-span-2 rounded-xl p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">Revenue Analytics</h4>
                      <p className="text-xs text-zinc-500">Last 30 days</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-violet-400">
                      <Activity className="h-4 w-4" />
                      Live
                    </div>
                  </div>
                  <svg viewBox="0 0 360 90" className="h-40 w-full sm:h-48">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgb(139, 92, 246)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="rgb(139, 92, 246)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={`M ${chartPoints} L 360,90 L 0,90 Z`}
                      fill="url(#chartGrad)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                    />
                    <motion.polyline
                      points={chartPoints}
                      fill="none"
                      stroke="url(#lineGrad)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="glass flex flex-col rounded-xl">
                  <div className="flex items-center justify-between border-b border-white/[0.06] p-4">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-violet-400" />
                      <span className="text-sm font-medium text-white">AI Assistant</span>
                    </div>
                    <button type="button" className="text-zinc-500 hover:text-white">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex-1 space-y-3 overflow-y-auto p-4">
                    <div className="rounded-lg bg-white/5 p-3 text-xs text-zinc-400">
                      Summarize today&apos;s automation performance.
                    </div>
                    <div className="rounded-lg bg-violet-500/15 p-3 text-xs text-violet-100">
                      847 tasks completed. 3 workflows need attention. Suggested:
                      enable auto-retry on webhook failures.
                    </div>
                    <div className="rounded-lg bg-white/5 p-3 text-xs text-zinc-400">
                      Create a weekly report for the team.
                    </div>
                    <div className="rounded-lg bg-violet-500/15 p-3 text-xs text-violet-100">
                      Report scheduled for Mondays 9 AM. I&apos;ll include revenue,
                      automations, and top insights.
                    </div>
                  </div>
                  <div className="border-t border-white/[0.06] p-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask anything..."
                        className="flex-1 rounded-lg bg-white/5 px-3 py-2 text-xs text-white placeholder:text-zinc-600 outline-none focus:ring-1 focus:ring-violet-500/50"
                        readOnly
                      />
                      <button
                        type="button"
                        className="rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-violet-500"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
