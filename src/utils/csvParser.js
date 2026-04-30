import Papa from 'papaparse'
import { THEME_LABELS } from '../data/surveyConfig.js'

// Required fields and the common CSV header variations we auto-detect.
export const REQUIRED_FIELDS = ['quarter', 'department', 'satisfactionScore', 'likelihoodToStay']
export const OPTIONAL_FIELDS = ['tenureYears', 'positiveThemes', 'concernThemes', 'comment']
export const ALL_FIELDS = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS]

const AUTO_DETECT = {
  quarter:          ['quarter', 'survey quarter', 'period', 'q'],
  department:       ['department', 'dept', 'team', 'group', 'division'],
  satisfactionScore:['satisfactionscore', 'satisfaction score', 'satisfaction', 'job satisfaction', 'job satisfaction score', 'how satisfied'],
  likelihoodToStay: ['likelihoodtostay', 'likelihood to stay', 'likely to stay', 'retention', 'plan to stay', 'likelihood'],
  tenureYears:      ['tenure', 'tenureyears', 'tenure years', 'years at company', 'years employed', 'length of service'],
  positiveThemes:   ['positivethemes', 'positive themes', 'positives', 'strengths', 'what is working'],
  concernThemes:    ['concernthemes', 'concern themes', 'concerns', 'issues', 'areas for improvement'],
  comment:          ['comment', 'comments', 'feedback', 'additional comments', 'open feedback', 'notes'],
}

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results),
      error: (err) => reject(err),
    })
  })
}

// Returns a best-guess mapping: { fieldName: csvHeader | null }
export function autoDetectMapping(csvHeaders) {
  const normalized = csvHeaders.map((h) => h.toLowerCase().trim())
  const mapping = {}
  for (const [field, candidates] of Object.entries(AUTO_DETECT)) {
    const match = candidates.find((c) => normalized.includes(c))
    mapping[field] = match ? csvHeaders[normalized.indexOf(match)] : null
  }
  return mapping
}

// Validates that all required fields have a column mapped.
export function validateMapping(mapping) {
  const errors = []
  for (const field of REQUIRED_FIELDS) {
    if (!mapping[field]) {
      errors.push(`"${fieldLabel(field)}" column is required but not mapped.`)
    }
  }
  return errors
}

// Transforms raw CSV rows into the internal response shape.
export function transformRows(rows, mapping) {
  return rows.map((row, i) => {
    const get = (field) => (mapping[field] ? row[mapping[field]] : undefined)

    const satRaw = parseFloat(get('satisfactionScore'))
    const ltsRaw = parseFloat(get('likelihoodToStay'))
    const tenureRaw = get('tenureYears') ? parseFloat(get('tenureYears')) : null

    return {
      id: i + 1,
      quarter: (get('quarter') || '').trim(),
      department: (get('department') || '').trim(),
      tenureYears: Number.isFinite(tenureRaw) ? tenureRaw : null,
      satisfactionScore: Number.isFinite(satRaw) ? Math.min(5, Math.max(1, satRaw)) : null,
      likelihoodToStay: Number.isFinite(ltsRaw) ? Math.min(5, Math.max(1, ltsRaw)) : null,
      positiveThemes: parseThemeList(get('positiveThemes')),
      concernThemes: parseThemeList(get('concernThemes')),
      comment: get('comment') ? get('comment').trim() || null : null,
    }
  }).filter((r) => r.satisfactionScore !== null && r.likelihoodToStay !== null && r.quarter && r.department)
}

// Validates transformed rows and returns row-level warnings.
export function validateRows(rows) {
  const warnings = []
  const skipped = rows.filter(
    (r) => r.satisfactionScore === null || r.likelihoodToStay === null || !r.quarter || !r.department
  ).length
  if (skipped > 0) warnings.push(`${skipped} row(s) skipped due to missing required values.`)
  const outOfRange = rows.filter(
    (r) => r.satisfactionScore < 1 || r.satisfactionScore > 5 || r.likelihoodToStay < 1 || r.likelihoodToStay > 5
  ).length
  if (outOfRange > 0) warnings.push(`${outOfRange} row(s) had scores outside 1–5 and were clamped.`)
  return warnings
}

function parseThemeList(val) {
  if (!val) return []
  // Accept comma-separated keys or labels
  return val.split(',').map((s) => s.trim().toLowerCase().replace(/\s+/g, '-')).filter(Boolean)
}

export function fieldLabel(field) {
  const labels = {
    quarter: 'Quarter',
    department: 'Department',
    satisfactionScore: 'Job satisfaction score',
    likelihoodToStay: 'Likelihood to stay score',
    tenureYears: 'Tenure (years)',
    positiveThemes: 'Positive themes',
    concernThemes: 'Concern themes',
    comment: 'Comment / feedback',
  }
  return labels[field] || field
}
