export default function FeedbackComments({ comments }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
      <div className="flex items-start justify-between mb-2">
        <h2 className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
          Recent employee comments
        </h2>
      </div>
      <p className="text-xs text-stone-400 mb-5 leading-relaxed">
        Comments are shared exactly as written. No names or identifying details are ever collected.
      </p>
      {comments.length === 0 ? (
        <p className="text-stone-400 text-sm">No comments for selected filters.</p>
      ) : (
        <ul className="space-y-5">
          {comments.map((c, i) => (
            <li key={i} className="flex gap-4">
              <div className="mt-1 w-1 rounded-full bg-violet-200 flex-shrink-0 self-stretch" />
              <div>
                <p className="text-stone-700 text-sm leading-relaxed">"{c.comment}"</p>
                <p className="text-xs text-stone-400 mt-1.5">{c.department} · {c.quarter}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
