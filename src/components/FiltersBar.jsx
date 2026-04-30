import { useMemo } from 'react'
import { TENURE_RANGES } from '../data/mockData.js'

export default function FiltersBar({ filters, onChange, data }) {
  const quarters = useMemo(
    () => [...new Set(data.map((r) => r.quarter))].sort(),
    [data]
  )
  const departments = useMemo(
    () => [...new Set(data.map((r) => r.department))].sort(),
    [data]
  )

  function toggleQuarter(q) {
    const next = filters.quarters.includes(q)
      ? filters.quarters.filter((x) => x !== q)
      : [...filters.quarters, q]
    onChange({ ...filters, quarters: next })
  }

  function toggleDepartment(d) {
    const next = filters.departments.includes(d)
      ? filters.departments.filter((x) => x !== d)
      : [...filters.departments, d]
    onChange({ ...filters, departments: next })
  }

  function setTenure(label) {
    const range = TENURE_RANGES.find((r) => r.label === label)
    onChange({ ...filters, tenureRange: range })
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-5 space-y-4">
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <fieldset>
          <legend className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Quarter</legend>
          <div className="flex flex-wrap gap-2">
            {quarters.map((q) => (
              <button key={q} onClick={() => toggleQuarter(q)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  filters.quarters.includes(q)
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : 'bg-white border-stone-300 text-stone-600 hover:border-violet-400'
                }`}>
                {q}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Department</legend>
          <div className="flex flex-wrap gap-2">
            {departments.map((d) => (
              <button key={d} onClick={() => toggleDepartment(d)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  filters.departments.includes(d)
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : 'bg-white border-stone-300 text-stone-600 hover:border-violet-400'
                }`}>
                {d}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Tenure</legend>
          <div className="flex flex-wrap gap-2">
            {TENURE_RANGES.map((r) => (
              <button key={r.label} onClick={() => setTenure(r.label)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  filters.tenureRange.label === r.label
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : 'bg-white border-stone-300 text-stone-600 hover:border-violet-400'
                }`}>
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="text-xs text-stone-400">
        No selection in a group means all values are included. Select one or more to narrow results.
      </p>
    </div>
  )
}
