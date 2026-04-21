import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Share2, Zap } from 'lucide-react';
import './CoreBusiness.css';

const CoreBusiness = () => {
    const navigate = useNavigate();
    return (
        <section id="business" className="business-section">
            <div className="section-container">
                <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
                    <h2 className="section-title">Core Business</h2>
                    <p className="section-subtitle">데이터 지능화의 새로운 패러다임을 제안합니다.</p>
                </motion.div>
                <div className="business-cards">
                    <motion.div 
                        className="business-card glass-card clickable" 
                        onClick={() => navigate('/business/aicall')} 
                        initial={{ opacity: 0, x: -30 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="card-icon"><MessageSquare size={32} color="var(--accent)" /></div>
                        <h3>AI Conversation (AI CALL)</h3>
                        <p>전문 대화 디자이너 기반 시나리오 설계, 금융권 특화 음성 봇/챗봇 구축 및 매니지드 서비스.</p>
                        <div className="tags">
                            <span>#현대카드</span><span>#농협은행</span><span>#시나리오설계</span>
                        </div>
                    </motion.div>
                    <motion.div 
                        className="business-card glass-card clickable" 
                        onClick={() => navigate('/business/ontology')}
                        initial={{ opacity: 0, x: 30 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="card-icon"><Share2 size={32} color="var(--accent)" /></div>
                        <h3>Ontology Automation</h3>
                        <p>기업 내 잠든 정형/비정형 데이터를 분석하여 그래프 DB로 자동 자산화.</p>
                        <div className="tags">
                            <span>#온톨로지구축</span><span>#데이터전처리</span><span>#지식그래프</span>
                        </div>
                    </motion.div>
                    <motion.div 
                        className="business-card glass-card clickable" 
                        onClick={() => navigate('/business/ax-agent')}
                        initial={{ opacity: 0, y: 30 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        viewport={{ once: true }}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="card-icon"><Zap size={32} color="var(--accent)" /></div>
                        <h3>AX Custom Agent</h3>
                        <p>기업별 맞춤형 워크플로우를 설계하고, 전략 설계 부터 실행까지, AI를 도입하는 것이 아니라, 일하는 방식을 완전히 바꿔드립니다.</p>
                        <div className="tags">
                            <span>#서비스디자인</span><span>#전략설계</span><span>#AX</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CoreBusiness;
