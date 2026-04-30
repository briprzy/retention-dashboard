// Maps logical field names to the actual column headers in the data source.
// When Google Sheets is connected, update these values to match the form's
// question text exactly — no other code needs to change.
export const FIELD_MAP = {
  quarter: 'quarter',
  department: 'department',
  tenureYears: 'tenureYears',
  satisfactionScore: 'satisfactionScore',
  likelihoodToStay: 'likelihoodToStay',
  positiveThemes: 'positiveThemes',
  concernThemes: 'concernThemes',
  comment: 'comment',
}

export const THEME_LABELS = {
  'good-culture': 'Positive culture',
  'growth': 'Growth opportunities',
  'compensation': 'Fair pay & benefits',
  'flexibility': 'Flexible working',
  'workload': 'Heavy workload',
  'unclear-direction': 'Unclear direction',
  'recognition': 'Lack of recognition',
  'tools': 'Outdated tools',
}
