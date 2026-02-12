import { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import styles from './Celebration.module.css';

const Celebration = () => {
    const [wishes, setWishes] = useState(0);

    const handleCelebrate = () => {
        setWishes(wishes + 1);

        // Confetti burst
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ec4899', '#3b82f6', '#a855f7', '#eab308']
        });

        // We can also spawn floating hearts manually if needed, but confetti covers the "burst".
    };

    return (
        <section className={styles.celebration}>
            <motion.h2
                className={styles.title}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                Send Your Love
            </motion.h2>

            <div className={styles.counter}>
                {wishes} {wishes === 1 ? 'Wish' : 'Wishes'} Sent
            </div>

            <motion.button
                className={styles.button}
                onClick={handleCelebrate}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <Heart fill="white" size={60} />
            </motion.button>

            {/* Optional: Add instructions or more text */}
            <p style={{ marginTop: '2rem', opacity: 0.6 }}>Tap to celebrate!</p>
        </section>
    );
};

export default Celebration;
