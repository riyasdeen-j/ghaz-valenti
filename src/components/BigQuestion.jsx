import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import confetti from 'canvas-confetti';
import styles from './BigQuestion.module.css';

const BigQuestion = ({ onYesClick }) => {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [showError, setShowError] = useState(false);
  const [noButtonVisible, setNoButtonVisible] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const containerRef = useRef(null);
  const noButtonRef = useRef(null);

  const messages = [
    "Oops! Try again! 😄",
    "Are you sure about that? 😏",
    "Nice try! 💕",
    "The NO is getting scared! 😂",
    "Almost caught it! 🏃",
  ];

  const moveNoButton = useCallback(() => {
    // Get viewport dimensions
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

    const buttonSize = 150;
    const padding = 50;

    // Random position within viewport bounds
    const maxX = vw - buttonSize - padding * 2;
    const maxY = vh - buttonSize - padding * 2;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoButtonPos({ x: newX, y: newY });
    setNoAttempts(prev => prev + 1);
  }, []);

  useEffect(() => {
    if (noAttempts >= 5 && noAttempts < 8) {
      setNoButtonSize(prev => Math.max(0.5, prev - 0.1));
    } else if (noAttempts >= 8) {
      setNoButtonVisible(false);
      setShowError(true);
    }
  }, [noAttempts]);

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoClick = () => {
    moveNoButton();
  };

  const handleYesClick = () => {
    // Epic confetti explosion
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#B76E79', '#F4E4C1', '#d4a5ab', '#ff6b8a', '#ffd700'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#B76E79', '#F4E4C1', '#d4a5ab', '#ff6b8a', '#ffd700'],
      });
    }, 250);

    // Heart-shaped confetti
    const heart = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    });

    confetti({
      shapes: [heart],
      particleCount: 50,
      spread: 180,
      origin: { y: 0.5 },
      scalar: 2,
      colors: ['#B76E79', '#ff6b8a', '#d4a5ab'],
    });

    setTimeout(() => onYesClick(), 2000);
  };

  return (
    <section className={styles.bigQuestion} id="question" ref={containerRef}>
      <div className={styles.content}>
        <AnimatePresence mode="wait">
          {showIntro ? (
            <motion.div
              key="intro"
              className={styles.introText}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
            >
              <TypeAnimation
                sequence={[
                  'Before we start our forever journey...',
                  2000,
                  () => setShowIntro(false),
                ]}
                wrapper="h2"
                speed={40}
                className={styles.introHeading}
              />
            </motion.div>
          ) : (
            <motion.div
              key="question"
              className={styles.questionContent}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
            >
              <motion.div
                className={styles.heartIcon}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              >
                💍
              </motion.div>

              <h2 className={styles.mainQuestion}>
                <TypeAnimation
                  sequence={[
                    'Will You Be My Valentine?',
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  cursor={false}
                />
              </h2>

              <p className={styles.subtitle}>This is the moment I've been waiting for...</p>

              <div className={styles.buttonsContainer}>
                <motion.button
                  className={styles.yesButton}
                  onClick={handleYesClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(183, 110, 121, 0.4)',
                      '0 0 40px rgba(183, 110, 121, 0.8)',
                      '0 0 20px rgba(183, 110, 121, 0.4)',
                    ],
                  }}
                  transition={{
                    boxShadow: { duration: 2, repeat: Infinity },
                  }}
                >
                  <span className={styles.yesText}>Yes! 💕</span>
                </motion.button>

                <AnimatePresence>
                  {noButtonVisible && (
                    <motion.button
                      ref={noButtonRef}
                      className={styles.noButton}
                      style={{
                        transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px) scale(${noButtonSize})`,
                      }}
                      onMouseEnter={handleNoHover}
                      onClick={handleNoClick}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        moveNoButton();
                      }}
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      No
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Attempt messages */}
              <AnimatePresence>
                {noAttempts > 0 && noAttempts <= 5 && (
                  <motion.p
                    className={styles.attemptMessage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    key={noAttempts}
                  >
                    {messages[Math.min(noAttempts - 1, messages.length - 1)]}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Error popup */}
              <AnimatePresence>
                {showError && (
                  <motion.div
                    className={styles.errorPopup}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <div className={styles.errorContent}>
                      <span className={styles.errorIcon}>❌</span>
                      <h3>Error 404</h3>
                      <p>"NO" not found in our love story!</p>
                      <span className={styles.errorHeart}>❤️</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative elements */}
      <div className={styles.floatingHearts}>
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className={styles.floatingHeart}
            initial={{ y: '100vh', x: `${15 + i * 15}vw`, opacity: 0 }}
            animate={{
              y: '-100vh',
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'linear',
            }}
          >
            💕
          </motion.span>
        ))}
      </div>
    </section>
  );
};

export default BigQuestion;
