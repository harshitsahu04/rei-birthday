
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = ({ onClickStart }) => {
    return (
        <section className={styles.hero}>
            {/* Background Particles */}
            <div className={styles.particles}>
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={styles.particle}
                        style={{
                            background: i % 2 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
                            width: `${Math.random() * 100 + 50}px`,
                            height: `${Math.random() * 100 + 50}px`,
                        }}
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                            scale: Math.random() * 0.5 + 0.5,
                        }}
                        animate={{
                            y: [null, Math.random() * -100],
                            x: [null, (Math.random() - 0.5) * 50],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5 }}
                className={styles.content}
            >
                <h2 className={styles.intro}>
                    A Celebration For
                </h2>
                <motion.h1
                    className={`${styles.name} neon-text`}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    Rei
                </motion.h1>
                <p className={styles.message}>
                    Today is not just another day. It's strictly, beautifully yours.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClickStart}
                    className={styles.button}
                >
                    Begin the Journey
                </motion.button>
            </motion.div>

            <motion.div
                className={styles.arrow}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ArrowDown size={32} />
            </motion.div>
        </section>
    );
};

export default Hero;
