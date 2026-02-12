import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Emotion.module.css';

const emotions = [
    { id: 1, label: "Love", color: "#ec4899", description: "You are the heartbeat of my happiest days." },
    { id: 2, label: "Admiration", color: "#3b82f6", description: "Your strength and kindness inspire me constantly." },
    { id: 3, label: "Trust", color: "#a855f7", description: "Safe is just how I feel when I'm with you." },
    { id: 4, label: "Gratitude", color: "#eab308", description: "Thank you for being the wonderful person you are." },
    { id: 5, label: "Joy", color: "#f97316", description: "Your laughter is my favorite sound in the world." },
    { id: 6, label: "Magic", color: "#14b8a6", description: "Life is simply more vibrant with you in it." },
];

const Emotion = () => {
    const [activeEmotion, setActiveEmotion] = useState(null);

    return (
        <section className={styles.emotion}>
            <motion.h2
                className={styles.title}
                initial={{ y: -50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
            >
                What You Mean to Me
            </motion.h2>

            <div className={styles.orbsContainer}>
                {emotions.map((emo) => (
                    <motion.div
                        key={emo.id}
                        className={styles.orbWrapper}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: emo.id * 0.1 }}
                    >
                        <motion.div
                            className={`${styles.orb} ${activeEmotion?.id === emo.id ? styles.active : ''}`}
                            style={{
                                background: `radial-gradient(circle at 30% 30%, ${emo.color}, transparent)`,
                                boxShadow: `0 0 20px ${emo.color}80, inset 0 0 10px ${emo.color}40`
                            }}
                            whileHover={{
                                scale: 1.2,
                                boxShadow: `0 0 40px ${emo.color}, inset 0 0 20px ${emo.color}`
                            }}
                            onClick={() => setActiveEmotion(emo)}
                        >
                            {/* Optional: Add icon inside? */}
                        </motion.div>
                        <span className={styles.orbLabel}>{emo.label}</span>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {activeEmotion && (
                    <motion.div
                        key={activeEmotion.id}
                        className={styles.messageArea}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className={styles.messageText} style={{ color: activeEmotion.color }}>
                            "{activeEmotion.description}"
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Emotion;
