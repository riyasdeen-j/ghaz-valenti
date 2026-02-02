import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Timeline.module.css';

const timelineData = [
  {
    id: 1,
    date: 'October 12',
    title: 'The Day We First Met',
    emoji: '💫',
    description: 'The moment our paths crossed and everything changed forever. A magical beginning to our beautiful story.',
    type: 'milestone',
    photo: '/photos/photo1.jpg',
  },
  {
    id: 2,
    date: 'November 20',
    title: 'Our Special Day',
    emoji: '💕',
    description: 'The day that made everything official. Our hearts knew we were meant to be together.',
    type: 'special',
    photo: '/photos/photo4.jpg',
  },
  {
    id: 3,
    date: 'Favorite Moments',
    title: 'Our Cherished Memories',
    emoji: '✨',
    description: '',
    type: 'memories',
    photo: '/photos/photo3.jpg',
    memories: [
      { icon: '📺', text: 'Binge-watching Stranger Things together' },
      { icon: '🎬', text: 'Our movie night watching Sirai' },
      { icon: '☕', text: 'Endless coffee dates and conversations' },
      { icon: '🏔️', text: 'Adventures to Kodaikanal & Kerala' },
    ],
  },
];

const TimelineItem = ({ item, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`${styles.timelineItem} ${isLeft ? styles.left : styles.right}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className={styles.timelineContent}>
        <motion.div
          className={`${styles.card} ${item.type === 'special' ? styles.specialCard : ''}`}
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className={styles.cardHeader}>
            <span className={styles.emoji}>{item.emoji}</span>
            <span className={styles.date}>{item.date}</span>
          </div>

          <h3 className={styles.title}>{item.title}</h3>

          {item.description && (
            <p className={styles.description}>{item.description}</p>
          )}

          {item.memories && (
            <div className={styles.memoriesList}>
              {item.memories.map((memory, idx) => (
                <motion.div
                  key={idx}
                  className={styles.memoryItem}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + idx * 0.15 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <span className={styles.memoryIcon}>{memory.icon}</span>
                  <span className={styles.memoryText}>{memory.text}</span>
                </motion.div>
              ))}
            </div>
          )}

          {/* Photo */}
          {item.photo && (
            <div className={styles.photoContainer}>
              <img
                src={item.photo}
                alt={item.title}
                className={styles.photo}
                loading="lazy"
              />
            </div>
          )}
        </motion.div>
      </div>

      {/* Timeline dot */}
      <motion.div
        className={styles.timelineDot}
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className={styles.dotInner} />
      </motion.div>
    </motion.div>
  );
};

const Timeline = () => {
  const [headerRef, headerInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className={styles.timeline} id="timeline">
      <div className={styles.container}>
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <p className={styles.sectionSubtitle}>Every moment with you is a treasure</p>
        </motion.div>

        <div className={styles.timelineWrapper}>
          <div className={styles.timelineLine} />

          {timelineData.map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
