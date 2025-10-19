import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './styles.module.scss';

const cardData = [
    {
        id: 1,
        title: "Creative Vision",
        description: "Exploring new possibilities in digital design and user experience.",
        color: "#FF6B6B",
        image: "/images/1.png"
    },
    {
        id: 2,
        title: "Innovation Hub",
        description: "Pushing boundaries with cutting-edge technology and creative solutions.",
        color: "#4ECDC4",
        image: "/images/2.png"
    },
    {
        id: 3,
        title: "Design Excellence",
        description: "Crafting beautiful, functional experiences that resonate with users.",
        color: "#45B7D1",
        image: "/images/3.png"
    },
    {
        id: 4,
        title: "Future Forward",
        description: "Building tomorrow's digital experiences today.",
        color: "#96CEB4",
        image: "/images/4.png"
    },
    {
        id: 5,
        title: "Art & Technology",
        description: "Where creativity meets innovation in perfect harmony.",
        color: "#FFEAA7",
        image: "/images/5.png"
    }
];

export default function HorizontalScrollParallax() {
    const container = useRef(null);
    
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

    return (
        <div ref={container} className={styles.container}>
            <div className={styles.stickyContainer}>
                <motion.div style={{ x }} className={styles.scrollContainer}>
                    {cardData.map((card, index) => (
                        <motion.div
                            key={card.id}
                            className={styles.card}
                            style={{ backgroundColor: card.color }}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.cardImage}>
                                <img src={card.image} alt={card.title} />
                            </div>
                            <div className={styles.cardContent}>
                                <h3>{card.title}</h3>
                                <p>{card.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
