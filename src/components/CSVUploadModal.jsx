import { useState, useRef } from 'react'
import {
  parseCSV,
  autoDetectMapping,
  validateMapping,
  transformRows,
  validateRows,
  ALL_FIELDS,
  REQUIRED_FIELDS,
  fieldLabel,
} from '../utils/csvParser.js'

const STEPS = { PICK: 'pick', MAP: 'map', PREVIEW: 'preview' }

export default function CSVUploadModal({ onImport, onClose }) {
  const [step, setStep] = useState(STEPS.PICK)
  const [parseResult, setParseResult] = useState(null)
  const [mapping, setMapping] = useState({})
  const [mappingErrors, setMappingErrors] = useState([])
  const [transformed, setTransformed] = useState([])
  const [rowWarnings, setRowWarnings] = useState([])
  const [fileError, setFileError] = useState(null)
  const inputRef = useRef()

  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    setFileError(null)
    try {
      const result = await parseCSV(file)
      if (!result.data.length) { setFileError('The file appears to be empty.'); return }
      const detected = autoDetectMapping(result.meta.fields || [])
      setParseResult(result)
      setMapping(detected)
      setStep(STEPS.MAP)
    } catch {
      setFileError('Could not read the file. Make sure it is a valid CSV.')
    }
  }

  function handleMappingChange(field, csvHeader) {
    setMapping((m) => ({ ...m, [field]: csvHeader || null }))
    setMappingErrors([])
  }

  function handleConfirmMapping() {
    const errors = validateMapping(mapping)
    if (errors.length) { setMappingErrors(errors); return }
    const rows = transformRows(parseResult.data, mapping)
    const warnings = validateRows(rows)
    setTransformed(rows)
    setRowWarnings(warnings)
    setStep(STEPS.PREVIEW)
  }

  function handleImport() {
    onImport(transformed)
  }

  const csvHeaders = parseResult?.meta?.fields || []
  const previewRows = transformed.slice(0, 8)

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <div>
            <h2 className="text-lg font-semibold text-stone-800">Upload survey results</h2>
            <p className="text-sm text-stone-500">
              {step === STEPS.PICK && 'Select a CSV exported from Google Forms or another survey tool.'}
              {step === STEPS.MAP && 'Match your CSV columns to the dashboard fields.'}
              {step === STEPS.PREVIEW && `Ready to import ${transformed.length} responses.`}
            </p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-700 text-xl leading-none">✕</button>
        </div>

        {/* Step indicator */}
        <div className="flex gap-0 px-6 pt-4">
          {['Upload file', 'Map columns', 'Preview & import'].map((label, i) => {
            const stepKeys = [STEPS.PICK, STEPS.MAP, STEPS.PREVIEW]
            const active = step === stepKeys[i]
            const done = stepKeys.indexOf(step) > i
            return (
              <div key={label} className="flex items-center gap-2 flex-1">
                <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-semibold flex-shrink-0
                  ${active ? 'bg-violet-600 text-white' : done ? 'bg-emerald-500 text-white' : 'bg-stone-200 text-stone-500'}`}>
                  {done ? '✓' : i + 1}
                </span>
                <span className={`text-xs font-medium ${active ? 'text-violet-700' : done ? 'text-emerald-700' : 'text-stone-400'}`}>{label}</span>
                {i < 2 && <div className={`flex-1 h-px mx-2 ${done ? 'bg-emerald-300' : 'bg-stone-200'}`} />}
              </div>
            )
          })}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">

          {/* Step 1: Pick file */}
          {step === STEPS.PICK && (
            <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-stone-300 rounded-xl bg-stone-50 gap-4">
              <div className="text-4xl">📄</div>
              <p className="text-stone-600 font-medium">Select a CSV file to upload</p>
              <p className="text-sm text-stone-400 text-center max-w-xs">
                Export your Google Form responses as a CSV and upload here. Column names will be matched automatically.
              </p>
              <button
                onClick={() => inputRef.current.click()}
                className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Choose file
              </button>
              <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={handleFile} />
              {fileError && <p className="text-red-500 text-sm">{fileError}</p>}
            </div>
          )}

          {/* Step 2: Map columns */}
          {step === STEPS.MAP && (
            <div className="space-y-4">
              <p className="text-sm text-stone-500">
                We detected <strong>{csvHeaders.length}</strong> columns. Confirm or adjust the mapping below.
                Fields marked <span className="text-red-500 font-medium">*</span> are required.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ALL_FIELDS.map((field) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      {fieldLabel(field)}
                      {REQUIRED_FIELDS.includes(field) && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    <select
                      value={mapping[field] || ''}
                      onChange={(e) => handleMappingChange(field, e.target.value)}
                      className="w-full text-sm border border-stone-300 rounded-lg px-3 py-2 bg-white text-stone-700 focus:outline-none focus:ring-2 focus:ring-violet-400"
                    >
                      <option value="">— not mapped —</option>
                      {csvHeaders.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              {mappingErrors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-1">
                  {mappingErrors.map((e, i) => (
                    <p key={i} className="text-red-600 text-sm">⚠ {e}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Preview */}
          {step === STEPS.PREVIEW && (
            <div className="space-y-4">
              {rowWarnings.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-1">
                  {rowWarnings.map((w, i) => <p key={i} className="text-amber-700 text-sm">⚠ {w}</p>)}
                </div>
              )}
              <p className="text-sm text-stone-500">
                Showing the first {previewRows.length} of <strong>{transformed.length}</strong> valid responses.
              </p>
              <div className="overflow-x-auto rounded-xl border border-stone-200">
                <table className="text-xs w-full">
                  <thead className="bg-stone-50 border-b border-stone-200">
                    <tr>
                      {['Quarter', 'Department', 'Tenure (yrs)', 'Satisfaction', 'Likely to stay', 'Comment'].map((h) => (
                        <th key={h} className="px-3 py-2 text-left font-semibold text-stone-600 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((r) => (
                      <tr key={r.id} className="border-b border-stone-100 last:border-0">
                        <td className="px-3 py-2 text-stone-700">{r.quarter}</td>
                        <td className="px-3 py-2 text-stone-700">{r.department}</td>
                        <td className="px-3 py-2 text-stone-500">{r.tenureYears ?? '—'}</td>
                        <td className="px-3 py-2 font-medium text-violet-700">{r.satisfactionScore}</td>
                        <td className="px-3 py-2 font-medium text-emerald-700">{r.likelihoodToStay}</td>
                        <td className="px-3 py-2 text-stone-500 max-w-xs truncate">{r.comment ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center px-6 py-4 border-t border-stone-200 bg-stone-50 rounded-b-2xl">
          <button
            onClick={step === STEPS.PICK ? onClose : () => setStep(step === STEPS.PREVIEW ? STEPS.MAP : STEPS.PICK)}
            className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
          >
            {step === STEPS.PICK ? 'Cancel' : '← Back'}
          </button>
          <div className="flex gap-3">
            {step === STEPS.MAP && (
              <button
                onClick={handleConfirmMapping}
                className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Preview data →
              </button>
            )}
            {step === STEPS.PREVIEW && (
              <button
                onClick={handleImport}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Import {transformed.length} responses
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
