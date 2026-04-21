import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Workflow, Cpu, Layers, Settings, Target, CheckCircle, ArrowRight } from 'lucide-react';
import ContactSection from '../components/ContactSection';
import './AxAgentPage.css';

const AxAgentPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const capabilities = [
        {
            icon: <Cpu size={40} />,
            title: "지능적 사고 (Reasoning)",
            desc: "단순한 데이터 조회를 넘어, 복잡한 상황을 논리적으로 분석하고 최적의 의사결정을 내리는 추론 능력을 갖추고 있습니다."
        },
        {
            icon: <Workflow size={40} />,
            title: "자율적 워크플로우 (Autonomy)",
            desc: "정해진 시나리오를 벗어나더라도, 목표를 달성하기 위해 필요한 다음 단계를 스스로 설계하고 실행합니다."
        },
        {
            icon: <Layers size={40} />,
            title: "시스템 융합 (Integration)",
            desc: "기업 내부 시스템(ERP, CRM) 및 온톨로지 지식 베이스와 완벽하게 결합되어 기업 고유의 문맥을 이해합니다."
        }
    ];

    const roadmap = [
        { step: "01", title: "비즈니스 진단", desc: "기존 업무 프로세스를 분석하고 AI 에이전트가 가장 큰 가치를 낼 수 있는 영역을 식별합니다." },
        { step: "02", title: "지식 및 로직 설계", desc: "기업 전용 온톨로지를 구축하고, 에이전트가 따라야 할 비즈니스 룰과 사고 체계를 설계합니다." },
        { step: "03", title: "에이전트 최적화", desc: "실제 환경과 유사한 시나리오 테스트를 통해 에이전트의 판단 정확도와 실행력을 극대화합니다." },
        { step: "04", title: "실전 투입 및 운영", desc: "기존 워크플로우에 에이전트를 통합하고, 실시간 모니터링을 통해 지속적으로 성능을 고도화합니다." }
    ];

    return (
        <div className="ax-agent-page">
            {/* Hero Section */}
            <section className="ax-hero">
                <div className="hero-visual">
                    <div className="circuit-bg"></div>
                </div>
                <div className="hero-content">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="badge">DPLab AX Custom Agent</span>
                        <h1 className="hero-title">
                            도입 그 이상의 혁신, <br/>
                            <span className="text-gradient">일하는 방식의 완전한 전환</span>
                        </h1>
                        <p className="hero-subtitle">
                            단순한 도구가 아닙니다. 당신의 비즈니스 로직을 완벽히 이해하고 <br/>
                            자율적으로 업무를 완결하는 '지능형 파트너'를 구축해 드립니다.
                        </p>
                        <button className="primary-button" onClick={scrollToContact}>
                            도입 컨설팅 신청하기 <ArrowRight size={22} style={{ marginLeft: '12px' }} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="vision-section">
                <div className="section-container">
                    <h2 className="section-title">Why AX Custom Agent?</h2>
                    <div className="vision-grid">
                        <motion.div className="vision-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h3>기존 AI 서비스의 한계</h3>
                            <ul>
                                <li><CheckCircle size={18} className="check" /> 단편적인 질의응답에 그치는 수동적 라이브러리</li>
                                <li><CheckCircle size={18} className="check" /> 사내 시스템과의 단절로 실무 적용의 어려움</li>
                                <li><CheckCircle size={18} className="check" /> 복잡한 멀티스텝 업무 처리의 불가능</li>
                            </ul>
                        </motion.div>
                        <motion.div className="vision-card highlight" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h3>DPLab AX Agent의 가치</h3>
                            <ul>
                                <li><Zap size={18} className="check" /> <strong>업무 완결형</strong>: 목표 달성을 위한 전체 프로세스 매니징</li>
                                <li><Zap size={18} className="check" /> <strong>강력한 연결성</strong>: 사내 DB 및 외부 API와의 유기적 연동</li>
                                <li><Zap size={18} className="check" /> <strong>지속적 성과</strong>: 실무진의 업무 난이도를 낮추는 실효적 성과</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Capabilities Section */}
            <section className="capabilities-section">
                <div className="section-container">
                    <h2 className="section-title">구현 가능한 핵심 역량</h2>
                    <div className="capabilities-grid">
                        {capabilities.map((item, idx) => (
                            <motion.div 
                                key={idx} 
                                className="capability-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="capability-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Roadmap Section */}
            <section className="roadmap-section">
                <div className="section-container">
                    <h2 className="section-title">AX 도입 로드맵</h2>
                    <div className="roadmap-container">
                        {roadmap.map((step, idx) => (
                            <motion.div 
                                key={idx} 
                                className="roadmap-step"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="step-num">{step.step}</div>
                                <h4>{step.title}</h4>
                                <p>{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="ax-cta">
                <div className="section-container">
                    <motion.div className="cta-box glass" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                        <h2>당신의 비즈니스에 <br/> 새로운 엔진을 다세요.</h2>
                        <p>DPLab과 함께 일하는 방식의 미래를 설계해 보세요.</p>
                        <button className="primary-button" style={{ padding: '15px 40px', fontSize: '1.2rem' }} onClick={scrollToContact}>
                            지금 무료 상담 시작하기 <ArrowRight size={20} style={{ marginLeft: '10px' }} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Contact Section */}
            <ContactSection />
        </div>
    );
};

export default AxAgentPage;
