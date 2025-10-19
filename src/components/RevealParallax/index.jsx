import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import styles from './styles.module.scss';

const contentSections = [
    {
        id: 1,
        title: "Our Philosophy",
        subtitle: "Design Thinking",
        content: "We believe in creating experiences that not only look beautiful but also solve real problems. Our approach combines aesthetic excellence with functional design principles.",
        image: "/images/6.png",
        reverse: false
    },
    {
        id: 2,
        title: "Innovation Process",
        subtitle: "Creative Methodology",
        content: "From concept to completion, we follow a rigorous process that ensures every project meets the highest standards of quality and innovation.",
        image: "/images/7.png",
        reverse: true
    },
    {
        id: 3,
        title: "Future Vision",
        subtitle: "Tomorrow's Design",
        content: "We're constantly exploring new technologies and methodologies to stay ahead of the curve and deliver cutting-edge solutions.",
        image: "/images/1.png",
        reverse: false
    }
];

export default function RevealParallax() {
    const container = useRef(null);
    
    return (
        <div ref={container} className={styles.container}>
            <div className={styles.contentContainer}>
                {contentSections.map((section, index) => (
                    <SectionReveal key={section.id} section={section} index={index} />
                ))}
            </div>
        </div>
    );
}

function SectionReveal({ section, index }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <motion.div
            ref={ref}
            className={`${styles.section} ${section.reverse ? styles.reverse : ''}`}
            style={{ y, opacity }}
        >
            <motion.div
                className={styles.imageContainer}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
            >
                <img src={section.image} alt={section.title} />
                <div className={styles.imageOverlay} />
            </motion.div>
            
            <motion.div
                className={styles.textContainer}
                initial={{ x: section.reverse ? 100 : -100, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : { x: section.reverse ? 100 : -100, opacity: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
            >
                <div className={styles.subtitle}>{section.subtitle}</div>
                <h2 className={styles.title}>{section.title}</h2>
                <p className={styles.content}>{section.content}</p>
            </motion.div>
        </motion.div>
    );
}
