import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

export default function TrendChart({ data }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
      <h2 className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-5">
        Score trends over time
      </h2>
      {data.length < 2 ? (
        <p className="text-stone-400 text-sm py-10 text-center">
          Select two or more quarters to see a trend line.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f5f0eb" />
            <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: '#a8a29e' }} />
            <YAxis domain={[1, 5]} tick={{ fontSize: 12, fill: '#a8a29e' }} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: 13, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
              formatter={(val, name) => [val?.toFixed(1), name]}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 13, paddingTop: 12 }} />
            <Line type="monotone" dataKey="satisfaction" name="Job satisfaction"
              stroke="#7c3aed" strokeWidth={2.5} dot={{ r: 4, fill: '#7c3aed', strokeWidth: 0 }} activeDot={{ r: 6 }} connectNulls />
            <Line type="monotone" dataKey="likelihoodToStay" name="Likelihood to stay"
              stroke="#0d9488" strokeWidth={2.5} dot={{ r: 4, fill: '#0d9488', strokeWidth: 0 }} activeDot={{ r: 6 }} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
