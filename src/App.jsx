import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleBackground from './components/ParticleBackground';
import LandingPage from './components/LandingPage';
import Timeline from './components/Timeline';
import Quiz from './components/Quiz';
import BigQuestion from './components/BigQuestion';
import FinalReveal from './components/FinalReveal';
import './App.css';

function App() {
  const [currentSection, setCurrentSection] = useState('landing');
  const [showFinalReveal, setShowFinalReveal] = useState(false);
  const [konamiActivated, setKonamiActivated] = useState(false);
  const [secretMessage, setSecretMessage] = useState(false);

  const timelineRef = useRef(null);
  const quizRef = useRef(null);
  const questionRef = useRef(null);

  // Konami code easter egg
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const konamiIndex = useRef(0);

  const handleKonami = useCallback((e) => {
    if (e.key === konamiCode[konamiIndex.current]) {
      konamiIndex.current++;
      if (konamiIndex.current === konamiCode.length) {
        setKonamiActivated(true);
        setSecretMessage(true);
        setTimeout(() => setSecretMessage(false), 5000);
        konamiIndex.current = 0;
      }
    } else {
      konamiIndex.current = 0;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKonami);
    return () => window.removeEventListener('keydown', handleKonami);
  }, [handleKonami]);

  const scrollToSection = (ref) => {
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollDown = () => {
    setCurrentSection('timeline');
    setTimeout(() => scrollToSection(timelineRef), 100);
  };

  const handleQuizComplete = () => {
    setCurrentSection('question');
    setTimeout(() => scrollToSection(questionRef), 100);
  };

  const handleYesClick = () => {
    setShowFinalReveal(true);
  };

  return (
    <div className="app">
      <ParticleBackground />

      {/* Secret message for Konami code */}
      <AnimatePresence>
        {secretMessage && (
          <motion.div
            className="secret-message"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
          >
            <span>🎮</span> Secret unlocked: You're the Player 2 to my life! 💕
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicator */}
      <div className="progress-dots">
        {['landing', 'timeline', 'quiz', 'question'].map((section, index) => (
          <div
            key={section}
            className={`progress-dot ${currentSection === section ? 'active' : ''}`}
            onClick={() => {
              setCurrentSection(section);
              const refs = [null, timelineRef, quizRef, questionRef];
              if (refs[index]) scrollToSection(refs[index]);
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!showFinalReveal ? (
          <motion.div
            key="main-content"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Landing Section */}
            <LandingPage onScrollDown={handleScrollDown} />

            {/* Timeline Section */}
            <div ref={timelineRef}>
              <Timeline />
            </div>

            {/* Quiz Section */}
            <div ref={quizRef}>
              <Quiz onComplete={handleQuizComplete} />
            </div>

            {/* Big Question Section */}
            <div ref={questionRef}>
              <BigQuestion onYesClick={handleYesClick} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="final-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <FinalReveal />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Double-click easter egg on hearts */}
      {konamiActivated && (
        <div className="konami-hearts">
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="konami-heart"
              initial={{ scale: 0 }}
              animate={{
                scale: [0, 1, 1, 0],
                y: [0, -100, -200, -300],
                x: (i - 2) * 50,
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              💖
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
