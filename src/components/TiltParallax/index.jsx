import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import styles from './styles.module.scss';

const tiltItems = [
    {
        id: 1,
        title: "Interactive Design",
        description: "Engaging user experiences through thoughtful interaction design",
        color: "#4A5568"
    },
    {
        id: 2,
        title: "Motion Graphics",
        description: "Bringing static designs to life with fluid animations",
        color: "#5A6C7D"
    },
    {
        id: 3,
        title: "User Research",
        description: "Understanding user needs through comprehensive research",
        color: "#6B7280"
    },
    {
        id: 4,
        title: "Prototyping",
        description: "Rapid iteration and validation of design concepts",
        color: "#4B5563"
    },
    {
        id: 5,
        title: "Brand Identity",
        description: "Creating memorable visual identities that resonate",
        color: "#6B7280"
    },
    {
        id: 6,
        title: "Digital Strategy",
        description: "Strategic planning for digital transformation",
        color: "#5A6C7D"
    }
];

export default function TiltParallax() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Interactive Elements</h2>
                <p className={styles.subtitle}>Hover and explore our capabilities</p>
            </div>
            
            <div className={styles.grid}>
                {tiltItems.map((item) => (
                    <TiltCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
}

function TiltCard({ item }) {
    const ref = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);
    
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);
    
    const handleMouseMove = (e) => {
        if (!ref.current) return;
        
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        
        x.set(xPct);
        y.set(yPct);
    };
    
    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={ref}
            className={styles.card}
            style={{
                rotateY: rotateY,
                rotateX: rotateX,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setIsHovered(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <div 
                className={styles.cardInner}
                style={{ backgroundColor: item.color }}
            >
                <motion.h3 
                    className={styles.cardTitle}
                    animate={{ y: isHovered ? -5 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {item.title}
                </motion.h3>
                
                <motion.p 
                    className={styles.cardDescription}
                    animate={{ 
                        opacity: isHovered ? 1 : 0.8,
                        y: isHovered ? -5 : 0 
                    }}
                    transition={{ duration: 0.3 }}
                >
                    {item.description}
                </motion.p>
                
                <motion.div
                    className={styles.cardOverlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                />
            </div>
        </motion.div>
    );
}
