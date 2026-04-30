// Shape mirrors a Google Form → Sheets export: one row per respondent.
// Fields map to flexible question keys defined in surveyConfig.js.

export const mockResponses = [
  // Q1 2024 — Engineering
  { id: 1,  quarter: 'Q1 2024', department: 'Engineering',  tenureYears: 1.5, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture', 'growth'],           concernThemes: ['workload'],              comment: 'Great team culture but the sprint pace can be exhausting.' },
  { id: 2,  quarter: 'Q1 2024', department: 'Engineering',  tenureYears: 3.2, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['flexibility'],                      concernThemes: ['unclear-direction', 'workload'], comment: null },
  { id: 3,  quarter: 'Q1 2024', department: 'Engineering',  tenureYears: 0.8, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'compensation'],     concernThemes: [],                        comment: 'Really happy here. Management is supportive and the pay is fair.' },
  { id: 4,  quarter: 'Q1 2024', department: 'Engineering',  tenureYears: 5.1, satisfactionScore: 3, likelihoodToStay: 2, positiveThemes: ['growth'],                           concernThemes: ['workload', 'recognition'], comment: 'I feel undervalued for the amount I contribute.' },
  { id: 5,  quarter: 'Q1 2024', department: 'Sales',        tenureYears: 2.0, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['compensation', 'good-culture'],     concernThemes: ['unclear-direction'],     comment: null },
  { id: 6,  quarter: 'Q1 2024', department: 'Sales',        tenureYears: 0.5, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['flexibility'],                      concernThemes: ['workload'],              comment: 'Quotas feel unrealistic right now.' },
  { id: 7,  quarter: 'Q1 2024', department: 'Sales',        tenureYears: 4.0, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['compensation', 'growth'],           concernThemes: [],                        comment: 'Commission structure is great, I feel motivated.' },
  { id: 8,  quarter: 'Q1 2024', department: 'Operations',   tenureYears: 6.0, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['good-culture'],                     concernThemes: ['recognition', 'tools'],  comment: 'Our tooling is outdated and slowing us down.' },
  { id: 9,  quarter: 'Q1 2024', department: 'Operations',   tenureYears: 2.5, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['flexibility', 'good-culture'],      concernThemes: [],                        comment: null },
  { id: 10, quarter: 'Q1 2024', department: 'HR',           tenureYears: 1.0, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture', 'growth'],           concernThemes: ['workload'],              comment: null },

  // Q2 2024 — slight improvement in Engineering, Sales dip
  { id: 11, quarter: 'Q2 2024', department: 'Engineering',  tenureYears: 1.8, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture', 'growth'],           concernThemes: ['workload'],              comment: null },
  { id: 12, quarter: 'Q2 2024', department: 'Engineering',  tenureYears: 3.5, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['flexibility', 'growth'],            concernThemes: [],                        comment: 'Improvement since last quarter. New processes are helping.' },
  { id: 13, quarter: 'Q2 2024', department: 'Engineering',  tenureYears: 1.1, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'compensation'],     concernThemes: [],                        comment: 'Still loving it.' },
  { id: 14, quarter: 'Q2 2024', department: 'Engineering',  tenureYears: 5.4, satisfactionScore: 3, likelihoodToStay: 2, positiveThemes: [],                                   concernThemes: ['recognition', 'workload'], comment: 'Nothing has changed for me.' },
  { id: 15, quarter: 'Q2 2024', department: 'Sales',        tenureYears: 2.3, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['compensation'],                     concernThemes: ['unclear-direction', 'workload'], comment: 'Leadership keeps changing priorities mid-quarter.' },
  { id: 16, quarter: 'Q2 2024', department: 'Sales',        tenureYears: 0.8, satisfactionScore: 2, likelihoodToStay: 2, positiveThemes: [],                                   concernThemes: ['workload', 'recognition'], comment: 'Feeling burnt out and not appreciated.' },
  { id: 17, quarter: 'Q2 2024', department: 'Sales',        tenureYears: 4.3, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['compensation', 'growth'],           concernThemes: [],                        comment: null },
  { id: 18, quarter: 'Q2 2024', department: 'Operations',   tenureYears: 6.3, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture'],                     concernThemes: ['tools'],                 comment: 'Culture is great, still waiting on the software upgrades.' },
  { id: 19, quarter: 'Q2 2024', department: 'Operations',   tenureYears: 2.8, satisfactionScore: 4, likelihoodToStay: 5, positiveThemes: ['flexibility', 'good-culture'],      concernThemes: [],                        comment: null },
  { id: 20, quarter: 'Q2 2024', department: 'HR',           tenureYears: 1.3, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'growth'],           concernThemes: [],                        comment: 'Really proud of the initiatives we launched this quarter.' },

  // Q3 2024 — overall improvement
  { id: 21, quarter: 'Q3 2024', department: 'Engineering',  tenureYears: 2.1, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'growth'],           concernThemes: [],                        comment: 'Workload concerns from last quarter were addressed.' },
  { id: 22, quarter: 'Q3 2024', department: 'Engineering',  tenureYears: 3.8, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['flexibility', 'growth'],            concernThemes: ['workload'],              comment: null },
  { id: 23, quarter: 'Q3 2024', department: 'Engineering',  tenureYears: 1.4, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'compensation'],     concernThemes: [],                        comment: null },
  { id: 24, quarter: 'Q3 2024', department: 'Engineering',  tenureYears: 5.7, satisfactionScore: 4, likelihoodToStay: 3, positiveThemes: ['growth'],                           concernThemes: ['recognition'],           comment: 'Better than before but still want to see career path clarity.' },
  { id: 25, quarter: 'Q3 2024', department: 'Sales',        tenureYears: 2.6, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['compensation', 'good-culture'],     concernThemes: [],                        comment: 'New sales manager has made a big difference.' },
  { id: 26, quarter: 'Q3 2024', department: 'Sales',        tenureYears: 1.1, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['growth'],                           concernThemes: ['unclear-direction'],     comment: null },
  { id: 27, quarter: 'Q3 2024', department: 'Sales',        tenureYears: 4.6, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['compensation', 'growth'],           concernThemes: [],                        comment: 'Best quarter yet for me personally.' },
  { id: 28, quarter: 'Q3 2024', department: 'Operations',   tenureYears: 6.6, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture', 'flexibility'],      concernThemes: ['tools'],                 comment: null },
  { id: 29, quarter: 'Q3 2024', department: 'Operations',   tenureYears: 3.1, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['flexibility', 'good-culture'],      concernThemes: [],                        comment: 'Flexible schedule has been a huge quality-of-life win.' },
  { id: 30, quarter: 'Q3 2024', department: 'HR',           tenureYears: 1.6, satisfactionScore: 4, likelihoodToStay: 5, positiveThemes: ['good-culture', 'growth'],           concernThemes: [],                        comment: null },

  // Q4 2024 — slight dip, holiday stress visible
  { id: 31, quarter: 'Q4 2024', department: 'Engineering',  tenureYears: 2.4, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture'],                     concernThemes: ['workload'],              comment: 'Q4 crunch is real. Would appreciate more buffer time.' },
  { id: 32, quarter: 'Q4 2024', department: 'Engineering',  tenureYears: 4.1, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['growth', 'flexibility'],            concernThemes: ['workload', 'recognition'], comment: null },
  { id: 33, quarter: 'Q4 2024', department: 'Engineering',  tenureYears: 1.7, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['good-culture', 'compensation'],     concernThemes: [],                        comment: 'Even in a busy quarter I feel supported.' },
  { id: 34, quarter: 'Q4 2024', department: 'Engineering',  tenureYears: 6.0, satisfactionScore: 3, likelihoodToStay: 2, positiveThemes: [],                                   concernThemes: ['recognition', 'unclear-direction'], comment: 'Thinking about my options. The recognition piece is a real issue.' },
  { id: 35, quarter: 'Q4 2024', department: 'Sales',        tenureYears: 2.9, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['compensation'],                     concernThemes: ['workload'],              comment: null },
  { id: 36, quarter: 'Q4 2024', department: 'Sales',        tenureYears: 1.4, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['good-culture'],                     concernThemes: ['unclear-direction'],     comment: 'End-of-year targets felt disconnected from reality.' },
  { id: 37, quarter: 'Q4 2024', department: 'Sales',        tenureYears: 4.9, satisfactionScore: 5, likelihoodToStay: 5, positiveThemes: ['compensation', 'growth'],           concernThemes: [],                        comment: 'Crushed my annual number. Feeling great.' },
  { id: 38, quarter: 'Q4 2024', department: 'Operations',   tenureYears: 6.9, satisfactionScore: 3, likelihoodToStay: 3, positiveThemes: ['good-culture'],                     concernThemes: ['tools', 'workload'],     comment: 'Tools issue is still unresolved. Slowing everything down.' },
  { id: 39, quarter: 'Q4 2024', department: 'Operations',   tenureYears: 3.4, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['flexibility'],                      concernThemes: [],                        comment: null },
  { id: 40, quarter: 'Q4 2024', department: 'HR',           tenureYears: 1.9, satisfactionScore: 4, likelihoodToStay: 4, positiveThemes: ['good-culture'],                     concernThemes: ['workload'],              comment: 'Busy season for us too, but the team is great.' },
]

export const QUARTERS = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024']
export const DEPARTMENTS = ['Engineering', 'Sales', 'Operations', 'HR']
export const TENURE_RANGES = [
  { label: 'All tenures', min: 0, max: Infinity },
  { label: 'Under 1 year', min: 0, max: 1 },
  { label: '1–3 years', min: 1, max: 3 },
  { label: '3+ years', min: 3, max: Infinity },
]
