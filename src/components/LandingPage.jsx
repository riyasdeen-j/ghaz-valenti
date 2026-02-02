import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import styles from './LandingPage.module.css';

const LandingPage = ({ onScrollDown }) => {
  return (
    <section className={styles.landing}>
      <motion.div
        className={styles.content}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <motion.div
          className={styles.heartContainer}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
        >
          <div className={styles.heart}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <TypeAnimation
            sequence={[
              'A Journey to Forever...',
              3000,
            ]}
            wrapper="span"
            speed={50}
            repeat={0}
            cursor={true}
          />
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          Our love story awaits
        </motion.p>

        <motion.button
          className={styles.scrollButton}
          onClick={onScrollDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={styles.scrollText}>Begin Our Story</span>
          <motion.div
            className={styles.scrollIcon}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
            </svg>
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Decorative elements */}
      <div className={styles.decorativeRing} />
      <div className={styles.decorativeRing2} />
    </section>
  );
};

export default LandingPage;
