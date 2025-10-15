import SkillsChart from './SkillsChart'

const AnalysisResult = ({ analysis }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Analysis Results</h2>
          <div className="flex items-center space-x-2">
            <span className="text-4xl font-bold text-purple-600">{analysis.overall_score}</span>
            <span className="text-gray-500">/100</span>
          </div>
        </div>

        {analysis.summary && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">Summary</h3>
            <p className="text-blue-800">{analysis.summary}</p>
          </div>
        )}

        <SkillsChart score={analysis.overall_score} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-green-600 mb-4 flex items-center">
            <span className="mr-2">✅</span> Key Skills Found
          </h3>
          <ul className="space-y-2">
            {analysis.key_skills.map((skill, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-orange-600 mb-4 flex items-center">
            <span className="mr-2">⚠️</span> Missing Skills
          </h3>
          <ul className="space-y-2">
            {analysis.missing_skills.map((skill, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-blue-600 mb-4 flex items-center">
          <span className="mr-2">💡</span> Improvement Suggestions
        </h3>
        <ul className="space-y-3">
          {analysis.improvements.map((improvement, index) => (
            <li key={index} className="flex items-start text-gray-700">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 mt-0.5 font-semibold text-sm">
                {index + 1}
              </span>
              <span>{improvement}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default AnalysisResult
