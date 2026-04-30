// Data service abstraction.
// All functions accept an explicit `allResponses` array so the caller controls
// whether demo data or uploaded CSV data is used. To connect Google Sheets,
// fetch rows in your data layer and pass them here — no changes needed below.
import { THEME_LABELS } from '../data/surveyConfig.js'

export function filterResponses(allResponses, { quarters, departments, tenureRange }) {
  return allResponses.filter((row) => {
    const inQuarter = quarters.length === 0 || quarters.includes(row.quarter)
    const inDept = departments.length === 0 || departments.includes(row.department)
    const tenure = row.tenureYears
    const inTenure = tenure === null || (tenure >= tenureRange.min && tenure < tenureRange.max)
    return inQuarter && inDept && inTenure
  })
}

export function getScoreSummary(responses) {
  if (responses.length === 0) return { satisfaction: null, likelihoodToStay: null, count: 0 }
  const satisfaction = avg(responses.map((r) => r.satisfactionScore))
  const likelihoodToStay = avg(responses.map((r) => r.likelihoodToStay))
  return { satisfaction, likelihoodToStay, count: responses.length }
}

export function getTrends(responses) {
  // Use quarters present in the data, in chronological order.
  const quarters = [...new Set(responses.map((r) => r.quarter))].sort()
  const byQuarter = groupBy(responses, (r) => r.quarter)
  return quarters.map((q) => {
    const rows = byQuarter[q] || []
    return {
      quarter: q,
      satisfaction: rows.length ? avg(rows.map((r) => r.satisfactionScore)) : null,
      likelihoodToStay: rows.length ? avg(rows.map((r) => r.likelihoodToStay)) : null,
    }
  })
}

export function getDepartmentScores(responses) {
  const departments = [...new Set(responses.map((r) => r.department))].sort()
  const byDept = groupBy(responses, (r) => r.department)
  return departments.map((d) => {
    const rows = byDept[d] || []
    return {
      department: d,
      satisfaction: rows.length ? avg(rows.map((r) => r.satisfactionScore)) : null,
      likelihoodToStay: rows.length ? avg(rows.map((r) => r.likelihoodToStay)) : null,
    }
  })
}

export function getThemes(responses) {
  const positiveCounts = {}
  const concernCounts = {}
  responses.forEach((r) => {
    ;(r.positiveThemes || []).forEach((t) => { positiveCounts[t] = (positiveCounts[t] || 0) + 1 })
    ;(r.concernThemes || []).forEach((t) => { concernCounts[t] = (concernCounts[t] || 0) + 1 })
  })
  const toSorted = (counts) =>
    Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([key, count]) => ({ key, label: THEME_LABELS[key] || humanize(key), count }))
  return { positiveThemes: toSorted(positiveCounts), concernThemes: toSorted(concernCounts) }
}

export function getComments(responses) {
  return responses
    .filter((r) => r.comment)
    .slice(-8)
    .reverse()
    .map((r) => ({ quarter: r.quarter, department: r.department, comment: r.comment }))
}

export function getRetentionRisk(summary) {
  const score = summary.likelihoodToStay
  if (score === null) return null
  if (score >= 4.0) return 'low'
  if (score >= 3.0) return 'medium'
  return 'high'
}

function avg(nums) {
  const valid = nums.filter((n) => typeof n === 'number' && !isNaN(n))
  if (!valid.length) return null
  return Math.round((valid.reduce((a, b) => a + b, 0) / valid.length) * 10) / 10
}

function groupBy(arr, keyFn) {
  return arr.reduce((acc, item) => {
    const k = keyFn(item)
    ;(acc[k] = acc[k] || []).push(item)
    return acc
  }, {})
}

function humanize(key) {
  return key.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
