import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

export default function DepartmentChart({ data }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
      <h2 className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-5">
        Results by department
      </h2>
      {data.length === 0 ? (
        <p className="text-stone-400 text-sm py-10 text-center">No data for selected filters.</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f0eb" />
            <XAxis dataKey="department" tick={{ fontSize: 12, fill: '#a8a29e' }} />
            <YAxis domain={[0, 5]} tick={{ fontSize: 12, fill: '#a8a29e' }} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: 13, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
              formatter={(val, name) => [val?.toFixed(1), name]}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 13, paddingTop: 12 }} />
            <Bar dataKey="satisfaction" name="Job satisfaction" radius={[6, 6, 0, 0]} fill="#7c3aed" />
            <Bar dataKey="likelihoodToStay" name="Likelihood to stay" radius={[6, 6, 0, 0]} fill="#0d9488" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
