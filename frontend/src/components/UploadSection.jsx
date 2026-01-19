import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const UploadSection = ({ onFileUpload, loading, error }) => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [jobRole, setJobRole] = useState('Data Science')

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    multiple: false,
    maxSize: 15 * 1024 * 1024  // 15MB in bytes
  })

  const handleAnalyze = () => {
    if (selectedFile) {
      onFileUpload(selectedFile, jobRole)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload Your Resume</h2>
      
      {/* Job Role Input */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Target Job Role
        </label>
        <input
          type="text"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
          placeholder="e.g., Data Science, Software Engineer, Product Manager"
          className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-400/50 focus:outline-none transition-all"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter the job role you're targeting for personalized analysis
        </p>
      </div>
      
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-3 border-dashed rounded-xl p-8 md:p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-teal-500 bg-teal-50 shadow-lg'
            : 'border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-teal-400 hover:shadow-md'
        }`}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center">
          <svg
            className={`w-16 h-16 md:w-20 md:h-20 mb-4 transition-colors ${
              isDragActive ? 'text-teal-500' : 'text-gray-400'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>

          {isDragActive ? (
            <p className="text-lg font-semibold text-teal-600">
              Drop your resume here...
            </p>
          ) : (
            <>
              <p className="text-lg font-semibold text-gray-800 mb-2">
                Drag & drop your resume here
              </p>
              <p className="text-sm text-gray-600 mb-2">or click to browse</p>
              <p className="text-xs text-gray-500">
                Supports PDF, DOCX, JPG, PNG (Max 15MB)
                <br />
                <span className="text-teal-600 font-medium">💡 Tip: PDF or DOCX format recommended for best results</span>
              </p>
            </>
          )}

          {selectedFile && (
            <div className="mt-6 p-4 bg-teal-50 rounded-lg border-2 border-teal-400 shadow-sm">
              <p className="text-sm font-medium text-teal-900">
                📄 {selectedFile.name}
              </p>
              <p className="text-xs text-teal-700 mt-1">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-300 rounded-lg">
          <p className="text-red-700 text-sm">❌ {error}</p>
        </div>
      )}

      {/* Analyze Button - Enhanced */}
      <button
        onClick={handleAnalyze}
        disabled={!selectedFile || loading}
        className="group relative w-full mt-6 overflow-hidden rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 transition-all duration-300 group-hover:from-teal-600 group-hover:via-cyan-600 group-hover:to-purple-700"></div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shine"></div>
        </div>
        
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
        
        {/* Button content */}
        <div className="relative flex items-center justify-center py-4 px-6 font-bold text-lg text-white transform group-hover:scale-105 transition-transform duration-300">
          {loading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span className="animate-pulse">Analyzing Resume...</span>
            </>
          ) : (
            <>
              <span className="mr-2 text-2xl group-hover:animate-bounce">🚀</span>
              <span>Analyze Resume with AI</span>
              <svg 
                className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </div>
      </button>
      
      {/* Add shine animation keyframes */}
      <style>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(200%) skewX(-12deg);
          }
        }
        .animate-shine {
          animation: shine 2s infinite;
        }
      `}</style>
    </div>
  )
}

export default UploadSection
