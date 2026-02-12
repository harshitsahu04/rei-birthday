import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Smile, Sun } from 'lucide-react';
import styles from './Story.module.css';

const moments = [
    {
        id: 1,
        title: "Our Start",
        content: "The day our paths crossed changed everything. A simple hello that started a universe.",
        icon: <Sparkles size={80} strokeWidth={1} />,
        color: "var(--color-primary)"
    },
    {
        id: 2,
        title: "Happiest Day",
        content: "Laughing until our sides hurt, chasing sunsets, and feeling infinite.",
        icon: <Sun size={80} strokeWidth={1} />,
        color: "var(--color-gold)"
    },
    {
        id: 3,
        title: "Favorite Memory",
        content: "That quiet evening, just us, when words weren't even needed.",
        icon: <Heart size={80} strokeWidth={1} />,
        color: "var(--color-accent)"
    },
    {
        id: 4,
        title: "Inside Jokes",
        content: "The silly little things that only we understand, and the joy they bring.",
        icon: <Smile size={80} strokeWidth={1} />,
        color: "var(--color-orange)"
    },
    {
        id: 5,
        title: "So Proud",
        content: "Seeing you shine and conquer your dreams with such grace.",
        icon: <Star size={80} strokeWidth={1} />,
        color: "var(--color-secondary)"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.8 },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 100
        }
    }
};

const Story = () => {
    return (
        <section className={styles.story}>
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                Our Moments Box
            </motion.h2>

            <motion.div
                className={styles.giftGrid}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {moments.map((moment) => (
                    <motion.div
                        key={moment.id}
                        className={styles.card}
                        variants={itemVariants}
                        style={{
                            borderTop: `4px solid ${moment.color}`
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className={styles.cardTitle} style={{ color: moment.color }}>
                            {moment.title}
                        </div>
                        <div className={styles.cardContent}>
                            {moment.content}
                        </div>
                        <div className={styles.cardIcon} style={{ color: moment.color }}>
                            {moment.icon}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Story;
