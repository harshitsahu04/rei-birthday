import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import styles from './Final.module.css';

const Final = () => {
    const [lit, setLit] = useState(false);
    const [showWish, setShowWish] = useState(false);

    const handleLight = () => {
        if (!lit) {
            setLit(true);
            setTimeout(() => setShowWish(true), 2000);
        }
    };

    return (
        <section className={`${styles.final} ${lit ? styles.active : ''}`}>
            <div
                className={styles.candleContainer}
                onClick={handleLight}
            >
                <div className={styles.cake}>
                    <div className={styles.candle}>
                        <div className={`${styles.flame} ${lit ? styles.lit : ''}`} />
                    </div>
                </div>
            </div>

            {!lit && <p className={styles.instruction}>Tap the candle to light the way.</p>}

            <h1 className={`${styles.wishText} ${showWish ? styles.visible : ''}`}>
                Make a Wish
            </h1>

            {showWish && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 2 }}
                    className="mt-8 text-xl text-gray-400 font-hand"
                >
                    Happy Birthday, Rei.
                </motion.p>
            )}
        </section>
    );
};

export default Final;
