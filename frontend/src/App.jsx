import { useState } from 'react'
import HomePage from './components/HomePage'
import FeaturesPage from './components/FeaturesPage'
import SuggestionsPage from './components/SuggestionsPage'
import UploadSection from './components/UploadSection'
import ResultSection from './components/ResultSection'
import { analyzeResume } from './api'

function App() {
  const [currentPage, setCurrentPage] = useState('home') // 'home', 'features', 'analyzer', 'suggestions'
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileUpload = async (file, jobRole) => {
    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const result = await analyzeResume(file, jobRole)
      setAnalysis(result)
    } catch (err) {
      console.error('Upload error:', err)
      console.error('Error response:', err.response)
      console.error('Error data:', err.response?.data)
      const errorMsg = err.response?.data?.detail || err.message || 'Failed to analyze resume. Please try again.'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  if (currentPage === 'home') {
    return (
      <HomePage 
        onGetStarted={() => setCurrentPage('analyzer')} 
        onShowFeatures={() => setCurrentPage('features')}
      />
    )
  }

  if (currentPage === 'features') {
    return (
      <FeaturesPage 
        onBack={() => setCurrentPage('home')}
        onGetStarted={() => setCurrentPage('analyzer')}
      />
    )
  }

  if (currentPage === 'suggestions' && analysis) {
    return (
      <SuggestionsPage 
        suggestions={analysis.improvements}
        onBack={() => {
          setCurrentPage('analyzer')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-lg border-b border-white/10 text-white py-6 md:py-8 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setCurrentPage('home')}
              className="text-white hover:text-teal-400 transition-colors flex items-center group"
            >
              <svg className="w-6 h-6 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </button>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg mr-3">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <path d="M35 20 L35 50 L55 50 L65 40 L65 20 Z" fill="white" stroke="white" strokeWidth="2"/>
                  <path d="M55 50 L55 40 L65 40" fill="white"/>
                  <line x1="40" y1="28" x2="52" y2="28" stroke="white" strokeWidth="2"/>
                  <line x1="40" y1="35" x2="52" y2="35" stroke="white" strokeWidth="2"/>
                  <circle cx="45" cy="55" r="15" fill="none" stroke="white" strokeWidth="4"/>
                  <line x1="56" y1="66" x2="70" y2="80" stroke="white" strokeWidth="5" strokeLinecap="round"/>
                  <path d="M42 58 L42 52 L45 50 L48 54 L48 58" fill="none" stroke="white" strokeWidth="1.5"/>
                </svg>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-purple-500 bg-clip-text text-transparent">AI Resume Analyzer</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <UploadSection 
            onFileUpload={handleFileUpload}
            loading={loading}
            error={error}
          />

          {analysis && (
            <ResultSection 
              analysis={analysis} 
              onViewSuggestions={() => setCurrentPage('suggestions')}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-lg border-t border-white/10 text-white py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg text-gray-400">
            © 2025 AI Resume Analyzer
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
