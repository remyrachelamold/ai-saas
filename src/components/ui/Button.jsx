import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-blue-500',
  secondary:
    'glass text-white hover:bg-white/10 hover:border-white/20',
  ghost: 'text-zinc-400 hover:text-white hover:bg-white/5',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030308]'

  const Component = href ? motion.a : motion.button
  const linkProps = href ? { href } : {}

  return (
    <Component
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      {...linkProps}
      {...props}
    >
      {children}
    </Component>
  )
}
