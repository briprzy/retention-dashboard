export default function ThemesList({ positiveThemes, concernThemes }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
        <h2 className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-4">
          What's working well
        </h2>
        {positiveThemes.length === 0 ? (
          <p className="text-stone-400 text-sm">No themes recorded for selected filters.</p>
        ) : (
          <ul className="space-y-3">
            {positiveThemes.map((t) => (
              <li key={t.key} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2.5 text-sm text-stone-700 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-teal-400 flex-shrink-0" />
                  <span className="truncate">{t.label}</span>
                </span>
                <span className="text-xs bg-teal-50 text-teal-700 font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0">
                  {t.count}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
        <h2 className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-4">
          Areas that need attention
        </h2>
        {concernThemes.length === 0 ? (
          <p className="text-stone-400 text-sm">No concerns flagged for selected filters.</p>
        ) : (
          <ul className="space-y-3">
            {concernThemes.map((t) => (
              <li key={t.key} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2.5 text-sm text-stone-700 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                  <span className="truncate">{t.label}</span>
                </span>
                <span className="text-xs bg-amber-50 text-amber-700 font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0">
                  {t.count}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
