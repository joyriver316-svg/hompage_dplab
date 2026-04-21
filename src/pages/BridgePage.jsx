import React from 'react';
import { motion } from 'framer-motion';
import { Map, Compass, Cpu, ArrowRight, ExternalLink, Database, Search, Workflow } from 'lucide-react';
import './BridgePage.css';

const BridgePage = () => {
    const modules = [
        {
            id: 'map',
            title: 'KNOWLEARN Map',
            subtitle: 'Knowledge Graph Auto-Construction',
            description: '비정형 문서와 사내 지식을 AI가 자동으로 분석하여 정교한 온톨로지 지식 그래프로 변환합니다.',
            icon: <Map size={32} />,
            color: '#00D1FF',
            features: ['자동 엔티티 추출', '관계 속성 정의', '스키마 매핑']
        },
        {
            id: 'explore',
            title: 'KNOWLEARN Explore',
            subtitle: 'Managed Expert Verification',
            description: 'AI가 생성한 지식을 도메인 전문가가 검토하고 보정하는 직관적인 인터페이스를 제공하여 지식의 정확도를 극대화합니다.',
            icon: <Search size={32} />,
            color: '#20C997',
            features: ['지식 시각화 편집', '전문가 피드백 루프', '버전 관리 시스템']
        },
        {
            id: 'orchestra',
            title: 'KNOWLEARN Orchestra',
            subtitle: 'Enterprise AI Agent Operator',
            description: '구축된 지식을 기반으로 다단계 추론과 복합 업무를 수행하는 AI 에이전트를 생성하고 효율적으로 운영합니다.',
            icon: <Workflow size={32} />,
            color: '#6366F1',
            features: ['멀티 에이전트 협업', '다단계 추론 엔진', 'API 통합 운영']
        }
    ];

    return (
        <div className="bridge-page">
            <div className="bridge-hero">
                <motion.div 
                    className="container"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="kb-badge">The Unified Intelligence Ecosystem</span>
                    <h1 className="bridge-title">
                        가장 완벽한 기업 데이터의 자산화,<br/>
                        <span className="text-gradient">KNOWLEARN Suite</span>
                    </h1>
                    <p className="bridge-subtitle">
                        단순한 챗봇을 넘어 지식의 추출부터 검증, 그리고 실행까지 담당하는<br/>
                        디피랩만의 지능형 솔루션 생태계를 만나보십시오.
                    </p>
                </motion.div>
            </div>

            <section className="modules-section">
                <div className="container">
                    <div className="modules-grid">
                        {modules.map((module, idx) => (
                            <motion.div 
                                key={module.id}
                                className="module-card glass-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                            >
                                <div className="module-icon-wrap" style={{ backgroundColor: `${module.color}15`, color: module.color }}>
                                    {module.icon}
                                </div>
                                <div className="module-header">
                                    <span className="module-sub" style={{ color: module.color }}>{module.subtitle}</span>
                                    <h3>{module.title}</h3>
                                </div>
                                <p className="module-desc">{module.description}</p>
                                <ul className="module-features">
                                    {module.features.map((f, i) => (
                                        <li key={i}><div className="dot" style={{ backgroundColor: module.color }}></div> {f}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="process-flow">
                <div className="container">
                    <div className="flow-card glass-card">
                        <div className="flow-header">
                            <h2>Infinite Cycle of Intelligence</h2>
                            <p>데이터가 지능이 되는 유기적인 순환 구조</p>
                        </div>
                        <div className="flow-steps">
                            <div className="flow-step">
                                <Database size={32} />
                                <span>External Data</span>
                            </div>
                            <ArrowRight className="flow-arrow" />
                            <div className="flow-step active" style={{ borderColor: '#00D1FF' }}>
                                <span>Map</span>
                            </div>
                            <ArrowRight className="flow-arrow" />
                            <div className="flow-step active" style={{ borderColor: '#20C997' }}>
                                <span>Explore</span>
                            </div>
                            <ArrowRight className="flow-arrow" />
                            <div className="flow-step active" style={{ borderColor: '#6366F1' }}>
                                <span>Orchestra</span>
                            </div>
                            <ArrowRight className="flow-arrow" />
                            <div className="flow-step">
                                <Cpu size={32} />
                                <span>Actions</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="bridge-footer-cta">
                <div className="container">
                    <motion.div 
                        className="cta-wrap glass-card"
                        whileHover={{ scale: 1.02 }}
                    >
                        <h3>당신의 비즈니스 데이터를 지능으로 전환할 준비가 되셨나요?</h3>
                        <div className="cta-btns">
                            <a href="https://knowlearn.kr" target="_blank" rel="noopener noreferrer" className="btn-primary">
                                <span>솔루션 서비스 바로가기</span>
                                <ExternalLink size={20} />
                            </a>
                            <a href="/#contact" className="btn-secondary glass">
                                <span>도입 상담 신청</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default BridgePage;
