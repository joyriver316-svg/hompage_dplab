import React from 'react';
import { motion } from 'framer-motion';
import './ClientsSection.css';

const ClientsSection = () => {
    const clients = [
        "현대카드", "NH농협은행", "미래에셋생명", "SK증권", "종로구 시설관리공단", "구로구 시설관리공단", "롯데카드", "나이콤", "Park & Play"
    ];

    return (
        <section className="clients-section">
            <div className="section-container">
                <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="section-title">Proven Reliability</h2>
                    <p className="section-subtitle">국내 유수의 금융권과 공공기관이 디피랩의 기술력을 신뢰하고 있습니다.</p>
                </motion.div>
                
                <div className="clients-grid">
                    {clients.map((client, idx) => (
                        <motion.div 
                            key={idx} 
                            className="client-logo-box"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <span className="client-name text-gradient">{client}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientsSection;
