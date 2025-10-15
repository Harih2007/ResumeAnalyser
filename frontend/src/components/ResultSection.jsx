import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const ResultSection = ({ analysis }) => {
  const chartData = {
    labels: ['Match Score', 'Remaining'],
    datasets: [
      {
        data: [analysis.overall_score, 100 - analysis.overall_score],
        backgroundColor: [
          'rgba(147, 51, 234, 0.8)',
          'rgba(229, 231, 235, 0.3)',
        ],
        borderColor: [
          'rgba(147, 51, 234, 1)',
          'rgba(229, 231, 235, 1)',
        ],
        borderWidth: 3,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.label + ': ' + context.parsed + '%'
          }
        }
      }
    },
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Summary Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Analysis Results</h2>
        
        {analysis.summary && (
          <div className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2 text-lg">📋 Summary</h3>
            <p className="text-blue-800">{analysis.summary}</p>
          </div>
        )}

        {/* Match Percentage Chart */}
        <div className="flex flex-col items-center my-8">
          <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-4">Match Percentage</h3>
          <div className="w-48 h-48 md:w-64 md:h-64 relative">
            <Doughnut data={chartData} options={chartOptions} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-purple-600">{analysis.overall_score}%</p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">Match Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills Found */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold text-green-600 mb-5 flex items-center">
            <span className="mr-2">✅</span> Skills Found
          </h3>
          <div className="space-y-3">
            {analysis.key_skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center p-3 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                <span className="text-gray-800 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold text-red-600 mb-5 flex items-center">
            <span className="mr-2">❌</span> Missing Skills
          </h3>
          <div className="space-y-3">
            {analysis.missing_skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center p-3 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition-colors"
              >
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                <span className="text-gray-800 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gemini's Suggestions */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-indigo-600 mb-5 flex items-center">
          <span className="mr-2">💡</span> Gemini's Suggestions
        </h3>
        <div className="space-y-4">
          {analysis.improvements.map((improvement, index) => (
            <div
              key={index}
              className="flex items-start p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200 hover:shadow-md transition-shadow"
            >
              <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4 font-bold text-sm">
                {index + 1}
              </span>
              <p className="text-gray-800 leading-relaxed">{improvement}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResultSection
