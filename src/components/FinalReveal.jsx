import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import styles from './FinalReveal.module.css';

// Photo gallery data
const photos = [
  { id: 1, src: '/photos/photo1.jpg', caption: 'Cafe Date' },
  { id: 2, src: '/photos/photo2.jpg', caption: 'Beautiful You' },
  { id: 3, src: '/photos/photo3.jpg', caption: 'Christmas Vibes' },
  { id: 4, src: '/photos/photo4.jpg', caption: 'Flowers For You' },
  { id: 5, src: '/photos/photo5.jpg', caption: 'Happy Moments' },
  { id: 6, src: '/photos/photo6.jpg', caption: 'Together' },
  { id: 7, src: '/photos/photo7.jpg', caption: 'Sweet Memories' },
  { id: 8, src: '/photos/photo8.jpg', caption: 'Fun Times' },
  { id: 9, src: '/photos/photo9.jpg', caption: 'Our Love' },
  { id: 10, src: '/photos/photo10.jpg', caption: 'Mall Adventures' },
  { id: 11, src: '/photos/photo11.jpg', caption: 'Your Smile' },
];

const FinalReveal = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);

  const loveMessage = [
    "From that first day on October 12,",
    "To our special November 20,",
    "Every coffee date, every Stranger Things episode,",
    "Every adventure from Kodaikanal to Kerala,",
    "Every moment with you has been perfect.",
    "",
    "You're my favorite person,",
    "My Korean food buddy,",
    "My Sirai movie partner,",
    "My everything.",
    "",
    "I can't wait to spend forever with you.",
  ];

  useEffect(() => {
    // Initial celebration
    const celebrate = () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B76E79', '#F4E4C1', '#d4a5ab', '#ff6b8a', '#ffd700'],
      });
    };

    celebrate();
    setTimeout(celebrate, 500);
    setTimeout(celebrate, 1000);

    // Start message reveal
    const timer = setTimeout(() => setShowMessage(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showMessage && currentLine < loveMessage.length) {
      const timer = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [showMessage, currentLine, loveMessage.length]);

  const triggerHearts = () => {
    const heart = confetti.shapeFromPath({
      path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    });

    confetti({
      shapes: [heart],
      particleCount: 30,
      spread: 100,
      origin: { y: 0.6, x: Math.random() },
      scalar: 1.5,
      colors: ['#B76E79', '#ff6b8a', '#d4a5ab'],
    });
  };

  return (
    <section className={styles.finalReveal}>
      {/* Background glow effects */}
      <div className={styles.backgroundGlow} />
      <div className={styles.backgroundGlow2} />

      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring' }}
          className={styles.celebrationHeader}
        >
          <motion.div
            className={styles.mainEmoji}
            animate={{
              rotate: [0, -10, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            🎉
          </motion.div>

          <h1 className={styles.title}>She Said Yes!</h1>

          <motion.div
            className={styles.heartsRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['💕', '❤️', '💕', '❤️', '💕'].map((heart, i) => (
              <motion.span
                key={i}
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.1,
                  repeat: Infinity,
                }}
                className={styles.heartEmoji}
              >
                {heart}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {showMessage && (
            <motion.div
              className={styles.messageCard}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.messageContent}>
                {loveMessage.slice(0, currentLine).map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`${styles.messageLine} ${line === '' ? styles.emptyLine : ''}`}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {currentLine >= loveMessage.length && (
                <motion.div
                  className={styles.finalHeart}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <span className={styles.bigHeart}>❤️</span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {currentLine >= loveMessage.length && (
          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.button
              className={styles.celebrateButton}
              onClick={triggerHearts}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>💕</span> Celebrate!
            </motion.button>
          </motion.div>
        )}

        {/* Photo gallery placeholder */}
        {currentLine >= loveMessage.length && (
          <motion.div
            className={styles.gallerySection}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <h3 className={styles.galleryTitle}>Our Memories</h3>
            <div className={styles.galleryGrid}>
              {photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  className={styles.galleryItem}
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className={styles.galleryPhoto}
                    loading="lazy"
                  />
                  <div className={styles.photoOverlay}>
                    <span>{photo.caption}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Forever together message */}
        {currentLine >= loveMessage.length && (
          <motion.div
            className={styles.foreverSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <p className={styles.foreverText}>
              Forever starts now... 💕
            </p>
            <div className={styles.signature}>
              <span className={styles.signatureText}>With all my love</span>
              <span className={styles.signatureHeart}>❤️</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Floating hearts background */}
      <div className={styles.floatingHearts}>
        {[...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className={styles.floatingHeart}
            initial={{
              y: '110vh',
              x: `${Math.random() * 100}vw`,
              opacity: 0,
              rotate: Math.random() * 360,
            }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.6, 0.6, 0],
              rotate: Math.random() * 360 + 180,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
          >
            {['💕', '❤️', '💖', '💗', '💝'][Math.floor(Math.random() * 5)]}
          </motion.span>
        ))}
      </div>
    </section>
  );
};

export default FinalReveal;
