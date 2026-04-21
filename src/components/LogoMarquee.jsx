import React from 'react';
import { motion } from 'framer-motion';
import './LogoMarquee.css';

const clients = [
    "현대카드", "NH농협은행", "LG CNS", "네이버", 
    "미래에셋생명", "SK증권", "코스콤", "다이퀘스트",
    "종로구 시설관리공단", "구로구 시설관리공단", "롯데카드", 
    "나이콤", "Park & Play", "농협은행", "A.Aura"
];

// Double the list to ensure smooth infinite loop
const doubleClients = [...clients, ...clients];

const LogoMarquee = () => {
    return (
        <section className="marquee-section">
            <div className="marquee-label">
                <p>Trusted by industry leaders and global innovators</p>
            </div>
            <div className="marquee-container">
                <div className="marquee-fade-left"></div>
                <motion.div 
                    className="marquee-track"
                    animate={{ x: [0, -2500] }} // Adjusted for longer list length
                    transition={{ 
                        repeat: Infinity, 
                        duration: 30, 
                        ease: "linear" 
                    }}
                >
                    {doubleClients.map((client, idx) => (
                        <div key={idx} className="marquee-item">
                            <span className="marquee-client-name">{client}</span>
                        </div>
                    ))}
                </motion.div>
                <div className="marquee-fade-right"></div>
            </div>
        </section>
    );
};

export default LogoMarquee;
