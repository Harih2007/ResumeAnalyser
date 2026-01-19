import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './ScrollReveal';
import StarBorder from './StarBorder';

gsap.registerPlugin(ScrollTrigger);

const SuggestionsPage = ({ suggestions, onBack }) => {
  const suggestionsRefs = useRef([]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    suggestionsRefs.current.forEach((el, index) => {
      if (!el) return;

      // Zoom in animation
      gsap.fromTo(
        el,
        {
          scale: 0.8,
          opacity: 0
        },
        {
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1
          }
        }
      );

      // Zoom out animation
      gsap.to(el, {
        scale: 0.8,
        opacity: 0,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: el,
          start: 'bottom 80%',
          end: 'bottom 20%',
          scrub: 1
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [suggestions.length]);

  // Calculate height for laser beam to reach 3rd suggestion
  // Title section (100vh) + 3 suggestion sections (3 * 100vh) = 400vh
  const laserHeight = suggestions.length >= 3 ? '400vh' : `${(suggestions.length + 1) * 100}vh`;

  return (
    <div className="min-h-screen bg-black relative">
      {/* Vertical Laser Beam - Continuous from top to bottom, thicker with base at top */}
      <div
        className="absolute left-1/2 top-0 z-0 pointer-events-none"
        style={{
          height: laserHeight,
          width: '300px',
          marginLeft: '-150px',
        }}
      >
        {/* Outer glow - reduced radiance */}
        <div
          className="absolute left-1/2 top-0 bottom-0"
          style={{
            width: '80px',
            marginLeft: '-40px',
            background: 'linear-gradient(to bottom, rgba(6, 182, 212, 0.3) 0%, rgba(6, 182, 212, 0.2) 50%, rgba(6, 182, 212, 0.1) 100%)',
            filter: 'blur(15px)',
          }}
        />
        {/* Core beam - thicker and tapered (wider at top) */}
        <div
          className="absolute left-1/2 top-0 bottom-0"
          style={{
            width: '20px',
            marginLeft: '-10px',
            background: 'linear-gradient(to bottom, rgba(6, 182, 212, 1) 0%, rgba(6, 182, 212, 0.9) 50%, rgba(6, 182, 212, 0.7) 100%)',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.6)',
            clipPath: 'polygon(30% 0%, 70% 0%, 55% 100%, 45% 100%)',
          }}
        />
        {/* Inner bright core */}
        <div
          className="absolute left-1/2 top-0 bottom-0"
          style={{
            width: '8px',
            marginLeft: '-4px',
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1) 0%, rgba(6, 182, 212, 1) 30%, rgba(6, 182, 212, 0.8) 100%)',
            clipPath: 'polygon(40% 0%, 60% 0%, 52% 100%, 48% 100%)',
          }}
        />
        {/* Animated particles */}
        <div
          className="absolute left-1/2 top-0 bottom-0 overflow-hidden"
          style={{
            width: '40px',
            marginLeft: '-20px',
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 w-2 h-2 rounded-full bg-cyan-300"
              style={{
                marginLeft: '-4px',
                animation: `laserParticle ${3 + i * 0.5}s linear infinite`,
                animationDelay: `${i * 0.4}s`,
                boxShadow: '0 0 8px rgba(6, 182, 212, 0.6)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Background gradient effect */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950/20 via-transparent to-purple-950/20 pointer-events-none z-0"></div>

      {/* Add keyframes for particle animation */}
      <style>{`
        @keyframes laserParticle {
          0% {
            top: 0%;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>

      {/* Top Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-purple-600 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-5 h-5">
              <path d="M35 20 L35 50 L55 50 L65 40 L65 20 Z" fill="white" stroke="white" strokeWidth="2" />
              <circle cx="45" cy="55" r="15" fill="none" stroke="white" strokeWidth="4" />
              <line x1="56" y1="66" x2="70" y2="80" stroke="white" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl">AI Resume Analyzer</span>
        </div>
        <button
          onClick={onBack}
          className="text-gray-300 hover:text-white transition-colors flex items-center group"
        >
          <svg className="w-6 h-6 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Results
        </button>
      </nav>

      {/* Main Content - Scroll Container */}
      <div className="relative z-10 px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Title */}
          <div className="text-center mb-20 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              💡 AI Suggestions
            </h1>
            <p className="text-2xl text-gray-400">
              Scroll down to reveal personalized recommendations
            </p>
          </div>

          {/* Suggestions - Each in its own section */}
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="min-h-screen flex items-center justify-center py-20"
              ref={el => suggestionsRefs.current[index] = el}
            >
              <StarBorder color="cyan" speed="4s" className="w-full">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 md:p-16">
                  <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-600 text-white rounded-full mb-12 font-bold text-4xl shadow-2xl shadow-cyan-500/50">
                      {index + 1}
                    </div>
                    <ScrollReveal
                      enableBlur={true}
                      baseOpacity={0.2}
                      baseRotation={2}
                      blurStrength={6}
                      containerClassName="text-white"
                      textClassName="text-2xl md:text-4xl leading-relaxed font-light"
                    >
                      {suggestion}
                    </ScrollReveal>
                  </div>
                </div>
              </StarBorder>
            </div>
          ))}


        </div>
      </div>
    </div>
  );
};

export default SuggestionsPage;
