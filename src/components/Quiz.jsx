import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import confetti from 'canvas-confetti';
import styles from './Quiz.module.css';

const quizData = [
  {
    id: 1,
    question: "What's your favorite color?",
    options: ['Red', 'Pink', 'Black', 'White'],
    correctAnswer: 2,
    correctMessage: "You know me so well! 🖤",
    emoji: '🎨',
  },
  {
    id: 2,
    question: "Our favorite series to binge together?",
    options: ['Friends', 'Breaking Bad', 'Stranger Things', 'The Office'],
    correctAnswer: 2,
    correctMessage: "Upside down adventures! 📺",
    emoji: '🎬',
  },
  {
    id: 3,
    question: "Which places have you explored?",
    options: ['Kodaikanal', 'Kerala', 'Ooty', 'Goa'],
    correctAnswer: [0, 1],
    multiSelect: true,
    correctMessage: "Our adventure spots! 🏔️",
    emoji: '✈️',
  },
  {
    id: 4,
    question: "Your seafood preference?",
    options: [
      { text: 'Fish', emoji: '🐟', correct: false },
      { text: 'Prawns', emoji: '🦐', correct: true },
      { text: 'Crab', emoji: '🦀', correct: false },
      { text: 'Squid', emoji: '🦑', correct: false },
    ],
    correctAnswer: 1,
    correctMessage: "Prawns lover! 🦐",
    emoji: '🍽️',
    hasEmoji: true,
  },
  {
    id: 5,
    question: "Which car do we spend special time together in?",
    options: ['Brezza', 'Grand Vitara', 'Hyryder'],
    correctAnswer: 1,
    correctMessage: "Our favorite ride! 🚗",
    emoji: '🚘',
    isCarQuestion: true,
  },
  {
    id: 6,
    question: "My favorite snack when we watch movies?",
    options: ['Popcorn', 'Chips', 'Nachos', 'Chocolate'],
    correctAnswer: 0,
    correctMessage: "Movie time essential! 🍿",
    emoji: '🎥',
    followUp: {
      question: "What flavor?",
      options: ['Caramel', 'Butter', 'Cheese'],
      correctAnswer: 1,
      correctMessage: "Butter makes everything better! 🧈",
    },
  },
  {
    id: 7,
    question: "Your go-to beverage?",
    options: ['Coffee', 'Tea', 'Juice', 'Smoothie'],
    correctAnswer: 0,
    correctMessage: "Coffee dates forever! ☕",
    emoji: '☕',
  },
  {
    id: 8,
    question: "Your perfect dress size for that special outfit I'm planning?",
    options: ['XS', 'S', 'M', 'L'],
    correctAnswer: 1,
    correctMessage: "Noted for something special! 👗",
    emoji: '👗',
  },
  {
    id: 9,
    question: "Your favorite cuisine?",
    options: ['Italian', 'Korean', 'Indian', 'Chinese'],
    correctAnswer: 1,
    correctMessage: "K-food lover! 🍜",
    emoji: '🍽️',
  },
];

const Quiz = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpAnswer, setFollowUpAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [multiSelectAnswers, setMultiSelectAnswers] = useState([]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const currentQ = quizData[currentQuestion];

  const handleAnswer = (index) => {
    if (currentQ.multiSelect) {
      const newAnswers = multiSelectAnswers.includes(index)
        ? multiSelectAnswers.filter(i => i !== index)
        : [...multiSelectAnswers, index];
      setMultiSelectAnswers(newAnswers);
      return;
    }

    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: index });

    const isCorrect = currentQ.hasEmoji
      ? currentQ.options[index].correct
      : index === currentQ.correctAnswer;

    if (isCorrect) {
      setScore(prev => prev + 1);
      // Small confetti for correct answer
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#B76E79', '#F4E4C1', '#d4a5ab'],
      });
    }

    // Check for follow-up question
    if (currentQ.followUp && index === currentQ.correctAnswer) {
      setShowFollowUp(true);
      return;
    }

    setTimeout(() => moveToNext(), 1000);
  };

  const handleFollowUpAnswer = (index) => {
    setFollowUpAnswer(index);
    if (index === currentQ.followUp.correctAnswer) {
      setScore(prev => prev + 0.5);
    }
    setTimeout(() => {
      setShowFollowUp(false);
      setFollowUpAnswer(null);
      moveToNext();
    }, 1000);
  };

  const handleMultiSelectSubmit = () => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: multiSelectAnswers });

    const correctAnswers = currentQ.correctAnswer;
    const isCorrect = correctAnswers.every(ans => multiSelectAnswers.includes(ans)) &&
                      multiSelectAnswers.every(ans => correctAnswers.includes(ans));

    if (isCorrect) {
      setScore(prev => prev + 1);
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#B76E79', '#F4E4C1', '#d4a5ab'],
      });
    }

    setMultiSelectAnswers([]);
    setTimeout(() => moveToNext(), 1000);
  };

  const moveToNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsComplete(true);
      setTimeout(() => setShowResult(true), 500);
    }
  };

  useEffect(() => {
    if (showResult && score >= 7) {
      // Big celebration for high score
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#B76E79', '#F4E4C1', '#d4a5ab'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#B76E79', '#F4E4C1', '#d4a5ab'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [showResult, score]);

  const progress = ((currentQuestion + 1) / quizData.length) * 100;

  return (
    <section className={styles.quiz} id="quiz" ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>How Well Do You Know Us?</h2>
          <p className={styles.sectionSubtitle}>Let's test our connection</p>
        </motion.div>

        {!isComplete ? (
          <motion.div
            className={styles.quizContainer}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Progress bar */}
            <div className={styles.progressBar}>
              <motion.div
                className={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className={styles.questionCounter}>
              Question {currentQuestion + 1} of {quizData.length}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={showFollowUp ? 'followup' : currentQuestion}
                className={styles.questionCard}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                {!showFollowUp ? (
                  <>
                    <div className={styles.questionEmoji}>{currentQ.emoji}</div>
                    <h3 className={styles.question}>{currentQ.question}</h3>

                    <div className={`${styles.optionsGrid} ${currentQ.isCarQuestion ? styles.carGrid : ''}`}>
                      {currentQ.options.map((option, index) => {
                        const optionText = currentQ.hasEmoji ? option.text : option;
                        const optionEmoji = currentQ.hasEmoji ? option.emoji : null;
                        const isSelected = currentQ.multiSelect
                          ? multiSelectAnswers.includes(index)
                          : selectedAnswers[currentQuestion] === index;

                        return (
                          <motion.button
                            key={index}
                            className={`${styles.optionButton} ${isSelected ? styles.selected : ''}`}
                            onClick={() => handleAnswer(index)}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            {optionEmoji && <span className={styles.optionEmoji}>{optionEmoji}</span>}
                            <span className={styles.optionText}>{optionText}</span>
                          </motion.button>
                        );
                      })}
                    </div>

                    {currentQ.multiSelect && (
                      <motion.button
                        className={styles.submitButton}
                        onClick={handleMultiSelectSubmit}
                        disabled={multiSelectAnswers.length === 0}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Confirm Selection
                      </motion.button>
                    )}
                  </>
                ) : (
                  <>
                    <div className={styles.questionEmoji}>🍿</div>
                    <h3 className={styles.question}>{currentQ.followUp.question}</h3>

                    <div className={styles.optionsGrid}>
                      {currentQ.followUp.options.map((option, index) => (
                        <motion.button
                          key={index}
                          className={`${styles.optionButton} ${followUpAnswer === index ? styles.selected : ''}`}
                          onClick={() => handleFollowUpAnswer(index)}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span className={styles.optionText}>{option}</span>
                        </motion.button>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          <AnimatePresence>
            {showResult && (
              <motion.div
                className={styles.resultCard}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: 'spring' }}
              >
                <div className={styles.resultEmoji}>
                  {score >= 7 ? '🎉' : score >= 5 ? '💕' : '💖'}
                </div>
                <h3 className={styles.resultTitle}>
                  You got {Math.round(score)}/{quizData.length}!
                </h3>
                <p className={styles.resultMessage}>
                  {score >= 7
                    ? "You know us perfectly! Our love is meant to be! 💕"
                    : score >= 5
                    ? "Pretty good! Our connection is strong! 💖"
                    : "We have so much more to discover together! 🌟"}
                </p>

                <motion.button
                  className={styles.continueButton}
                  onClick={onComplete}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Something Special Awaits...</span>
                  <span className={styles.buttonArrow}>→</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default Quiz;
