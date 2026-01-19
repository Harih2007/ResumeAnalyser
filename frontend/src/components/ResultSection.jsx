import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import CountUp from './CountUp'
import GradualBlur from './GradualBlur'

ChartJS.register(ArcElement, Tooltip, Legend)

const ResultSection = ({ analysis, onViewSuggestions }) => {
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
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Analysis Results</h2>
        </div>
        
        {analysis.summary && (
          <div className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2 text-lg">📋 Summary</h3>
            <p className="text-blue-800">{analysis.summary}</p>
          </div>
        )}

        {/* Match Percentage Charts */}
        <div className="grid md:grid-cols-2 gap-6 my-8">
          {/* Overall Score */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Resume Quality</h3>
            <div className="w-48 h-48 relative">
              <Doughnut data={chartData} options={chartOptions} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold text-purple-600">
                    <CountUp to={analysis.overall_score} duration={1.5} />%
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Quality</p>
                </div>
              </div>
            </div>
          </div>

          {/* Job Match */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Job Match</h3>
            <div className="w-48 h-48 relative">
              <Doughnut 
                data={{
                  labels: ['Match', 'Gap'],
                  datasets: [{
                    data: [analysis.match_percentage || analysis.overall_score, 100 - (analysis.match_percentage || analysis.overall_score)],
                    backgroundColor: ['rgba(20, 184, 166, 0.8)', 'rgba(229, 231, 235, 0.3)'],
                    borderColor: ['rgba(20, 184, 166, 1)', 'rgba(229, 231, 235, 1)'],
                    borderWidth: 3,
                  }]
                }} 
                options={chartOptions} 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold text-teal-600">
                    <CountUp to={analysis.match_percentage || analysis.overall_score} duration={1.5} delay={0.2} />%
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Match</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Job */}
      {analysis.recommended_job && (
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl shadow-xl p-8 border-2 border-teal-200">
          <h3 className="text-2xl font-bold text-teal-700 mb-4 flex items-center">
            <span className="mr-2">🎯</span> Recommended Job Match
          </h3>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-2xl font-bold text-gray-800">{analysis.recommended_job}</h4>
              <span className="text-3xl font-bold text-teal-600">
                <CountUp to={analysis.recommended_job_match} duration={1.5} delay={0.4} />%
              </span>
            </div>
            <p className="text-gray-700 leading-relaxed">{analysis.recommended_job_reason}</p>
          </div>
        </div>
      )}

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills Found */}
        <div className="bg-white rounded-2xl shadow-xl p-6 relative" style={{ maxHeight: '400px', overflow: 'hidden' }}>
          <div style={{ height: '100%', overflowY: 'auto', paddingBottom: '1rem' }}>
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
          <GradualBlur
            target="parent"
            position="bottom"
            height="3rem"
            strength={2}
            divCount={5}
            curve="bezier"
            exponential={true}
            opacity={0.9}
          />
        </div>

        {/* Missing Skills */}
        <div className="bg-white rounded-2xl shadow-xl p-6 relative" style={{ maxHeight: '400px', overflow: 'hidden' }}>
          <div style={{ height: '100%', overflowY: 'auto', paddingBottom: '1rem' }}>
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
          <GradualBlur
            target="parent"
            position="bottom"
            height="3rem"
            strength={2}
            divCount={5}
            curve="bezier"
            exponential={true}
            opacity={0.9}
          />
        </div>
      </div>

      {/* AI Suggestions Button - Bottom */}
      <div className="flex justify-center py-8">
        <button
          onClick={onViewSuggestions}
          className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center space-x-3 shadow-lg hover:shadow-2xl hover:scale-105 font-semibold text-lg"
        >
          <span>💡 View AI Suggestions To Make Your Resume Better</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>

    </div>
  )
}

export default ResultSection
