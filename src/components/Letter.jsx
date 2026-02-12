import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Letter.module.css';

const letterContent = `Dear Rei,

On this special day, I wanted to remind you of how extraordinary you are. Your laughter lights up the darkest rooms, and your kindness touches everyone you meet.

May this year bring you as much joy as you give to the world.

With all my love,`;

const Letter = () => {
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.5 });

    useEffect(() => {
        if (isInView && !isTyping && displayedText.length === 0) {
            setIsTyping(true);
            let i = 0;
            const intervalId = setInterval(() => {
                setDisplayedText(letterContent.slice(0, i + 1));
                i++;
                if (i === letterContent.length) {
                    clearInterval(intervalId);
                    setIsTyping(false);
                }
            }, 50); // Typing speed
            return () => clearInterval(intervalId);
        }
    }, [isInView]);

    return (
        <section className={styles.letter} ref={containerRef}>
            <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1 }}
            >
                <h2 className={styles.header}>A Letter For You</h2>
                <div className={styles.content}>
                    {displayedText}
                    {isTyping && <span className={styles.cursor} />}
                </div>
                <motion.div
                    className={styles.signature}
                    initial={{ opacity: 0 }}
                    animate={!isTyping && isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1, duration: 2 }}
                >
                    - [Your Name]
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Letter;
