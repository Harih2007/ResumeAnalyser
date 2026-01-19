import { useState } from 'react';
import Orb from './Orb';

const HomePage = ({ onGetStarted, onShowFeatures }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Top Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-purple-600 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-5 h-5">
              <path d="M35 20 L35 50 L55 50 L65 40 L65 20 Z" fill="white" stroke="white" strokeWidth="2"/>
              <circle cx="45" cy="55" r="15" fill="none" stroke="white" strokeWidth="4"/>
              <line x1="56" y1="66" x2="70" y2="80" stroke="white" strokeWidth="5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-white font-bold text-xl">AI Resume Analyzer</span>
        </div>
        <div className="flex items-center space-x-6">
          <button className="text-white font-semibold">Home</button>
          <button onClick={onShowFeatures} className="text-gray-300 hover:text-white transition-colors">Features</button>
        </div>
      </nav>

      {/* Large Centered Orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] cursor-pointer">
          <Orb hue={260} hoverIntensity={1.0} rotateOnHover={true} />
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="text-white">
              Transform your resume
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Get AI-powered insights, skill analysis, and personalized job recommendations in seconds
          </p>

          {/* CTA Button */}
          <button
            onClick={onGetStarted}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-full hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/50"
          >
            <span className="relative z-10 flex items-center">
              Get Started
              <svg 
                className={`ml-2 w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
