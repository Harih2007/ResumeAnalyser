import { useState } from 'react'
import UploadSection from './components/UploadSection'
import ResultSection from './components/ResultSection'
import { analyzeResume } from './api'

function App() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileUpload = async (file) => {
    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const result = await analyzeResume(file)
      setAnalysis(result)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6 md:py-8 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-2">
            🤖 AI Resume Analyzer
          </h1>
          <p className="text-center text-base md:text-lg text-purple-100">
            Get instant AI-powered insights on your resume
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <UploadSection 
            onFileUpload={handleFileUpload}
            loading={loading}
            error={error}
          />

          {analysis && <ResultSection analysis={analysis} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg">
            Built with <span className="text-purple-400">Gemini AI</span> and <span className="text-indigo-400">Kiro</span> ✨
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
