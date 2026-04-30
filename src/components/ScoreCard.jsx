export default function ScoreCard({ title, score, max = 5, subtitle, colorClass = 'text-violet-600', barClass = 'bg-violet-500' }) {
  const pct = score !== null ? (score / max) * 100 : 0

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 flex flex-col gap-3">
      <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest">{title}</p>
      {score !== null ? (
        <>
          <p className={`text-4xl font-bold ${colorClass}`}>
            {score.toFixed(1)}
            <span className="text-lg text-stone-300 font-normal"> / {max}</span>
          </p>
          <div className="w-full bg-stone-100 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-700 ${barClass}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          {subtitle && <p className="text-xs text-stone-400 leading-relaxed">{subtitle}</p>}
        </>
      ) : (
        <p className="text-stone-400 text-sm">No data for selected filters</p>
      )}
    </div>
  )
}
