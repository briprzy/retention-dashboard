import { useState, useMemo } from 'react'
import { TENURE_RANGES } from '../data/mockData.js'
import { mockResponses } from '../data/mockData.js'
import {
  filterResponses,
  getScoreSummary,
  getTrends,
  getDepartmentScores,
  getThemes,
  getComments,
  getRetentionRisk,
} from '../services/dataService.js'
import FiltersBar from './FiltersBar.jsx'
import ScoreCard from './ScoreCard.jsx'
import RiskBadge from './RiskBadge.jsx'
import TrendChart from './TrendChart.jsx'
import DepartmentChart from './DepartmentChart.jsx'
import ThemesList from './ThemesList.jsx'
import FeedbackComments from './FeedbackComments.jsx'
import CSVUploadModal from './CSVUploadModal.jsx'

const DEFAULT_FILTERS = {
  quarters: [],
  departments: [],
  tenureRange: TENURE_RANGES[0],
}

export default function Dashboard({ onLogout }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [uploadedData, setUploadedData] = useState(null)
  const [showUpload, setShowUpload] = useState(false)

  const activeData = uploadedData ?? mockResponses
  const isDemo = uploadedData === null

  const responses = useMemo(() => filterResponses(activeData, filters), [activeData, filters])
  const summary = useMemo(() => getScoreSummary(responses), [responses])
  const trends = useMemo(() => getTrends(responses), [responses])
  const deptScores = useMemo(() => getDepartmentScores(responses), [responses])
  const { positiveThemes, concernThemes } = useMemo(() => getThemes(responses), [responses])
  const comments = useMemo(() => getComments(responses), [responses])
  const risk = useMemo(() => getRetentionRisk(summary), [summary])

  function handleImport(rows) {
    setUploadedData(rows)
    setFilters(DEFAULT_FILTERS)
    setShowUpload(false)
  }

  return (
    <div className="min-h-screen bg-warm-50">
      {showUpload && (
        <CSVUploadModal onImport={handleImport} onClose={() => setShowUpload(false)} />
      )}

      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-stone-800">Employee Retention Dashboard</h1>
            <p className="text-sm text-stone-400 mt-0.5">
              {summary.count} {summary.count === 1 ? 'response' : 'responses'} ·{' '}
              {isDemo ? (
                <span className="text-amber-600 font-medium">Demo data</span>
              ) : (
                <span className="text-emerald-600 font-medium">Your survey data</span>
              )}{' '}
              · All results are anonymous and aggregated
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {!isDemo && (
              <button
                onClick={() => { setUploadedData(null); setFilters(DEFAULT_FILTERS) }}
                className="text-xs text-stone-500 hover:text-stone-800 border border-stone-300 rounded-lg px-3 py-1.5 transition-colors"
              >
                Switch to demo
              </button>
            )}
            <button
              onClick={() => setShowUpload(true)}
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <span>↑</span> Upload CSV
            </button>
            <button onClick={onLogout} className="text-sm text-stone-400 hover:text-stone-700 transition-colors">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <FiltersBar filters={filters} onChange={setFilters} data={activeData} />

        <RiskBadge risk={risk} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ScoreCard
            title="Overall job satisfaction"
            score={summary.satisfaction}
            subtitle="Average score out of 5 — how satisfied employees feel in their role"
            colorClass="text-violet-600"
            barClass="bg-violet-500"
          />
          <ScoreCard
            title="Likelihood to stay"
            score={summary.likelihoodToStay}
            subtitle="How likely employees say they are to remain at the company"
            colorClass="text-teal-600"
            barClass="bg-teal-500"
          />
        </div>

        <TrendChart data={trends} />

        <DepartmentChart data={deptScores} />

        <ThemesList positiveThemes={positiveThemes} concernThemes={concernThemes} />

        <FeedbackComments comments={comments} />
      </main>
    </div>
  )
}
