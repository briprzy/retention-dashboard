const RISK_CONFIG = {
  low: {
    label: 'Low Retention Risk',
    bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-800', dot: 'bg-teal-500',
    description: "Most employees say they plan to stay. Keep doing what's working.",
  },
  medium: {
    label: 'Medium Retention Risk',
    bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', dot: 'bg-amber-400',
    description: 'Some employees are uncertain about staying. Review the concern themes below and consider follow-up conversations.',
  },
  high: {
    label: 'High Retention Risk',
    bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800', dot: 'bg-rose-500',
    description: 'A significant number of employees may be considering leaving. Immediate attention is recommended.',
  },
}

export default function RiskBadge({ risk }) {
  if (!risk) return null
  const cfg = RISK_CONFIG[risk]
  return (
    <div className={`rounded-2xl border ${cfg.bg} ${cfg.border} p-5 flex items-start gap-4`}>
      <span className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      <div>
        <p className={`font-semibold text-sm ${cfg.text}`}>{cfg.label}</p>
        <p className="text-sm text-stone-600 mt-1 leading-relaxed">{cfg.description}</p>
      </div>
    </div>
  )
}
