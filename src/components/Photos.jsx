import { motion } from 'framer-motion';
import styles from './Photos.module.css';

const images = [
    { id: 1, caption: "Summer '23", color: "#fca5a5" },
    { id: 2, caption: "New Year's Eve", color: "#bef264" },
    { id: 3, caption: "Paris", color: "#7dd3fc" },
    { id: 4, caption: "Weekend Getaway", color: "#d8b4fe" },
    { id: 5, caption: "Just Because", color: "#fdba74" },
    { id: 6, caption: "Best Friends", color: "#cbd5e1" },
];

const Photos = () => {
    return (
        <section className={styles.gallery}>
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                Our Adventure Book
            </motion.h2>

            <div className={styles.grid}>
                {images.map((img) => (
                    <motion.div
                        key={img.id}
                        className={styles.photoCard}
                        style={{ backgroundColor: img.color }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: img.id * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.photoOverlay}>
                            <span className={styles.caption}>{img.caption}</span>
                        </div>
                        {/* Real App: <img src={img.src} alt={img.caption} className="absolute inset-0 w-full h-full object-cover" /> */}
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Photos;
