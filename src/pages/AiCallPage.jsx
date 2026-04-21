import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, BarChart2, ShieldCheck, BrainCircuit, MessageCircle, PhoneCall, PhoneOutgoing, ArrowRight } from 'lucide-react';
import ContactSection from '../components/ContactSection';
import './AiCallPage.css';

const AiCallPage = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [chatLogs, setChatLogs] = useState([]);

    const fullDemoLogs = [
        { sender: 'ai', text: "안녕하세요, 농협은행 AI 콜센터입니다. 무엇을 도와드릴까요?", delay: 1000 },
        { sender: 'user', text: "카드를 잃어버려서 분실 신고하려고 하는데요.", delay: 3000 },
        { sender: 'ai', text: "네, 신속하게 도와드리겠습니다. 고객님의 휴대폰 번호로 본인 인증 알림톡을 발송했습니다. 확인 부탁드립니다.", delay: 5000 },
        { sender: 'user', text: "네, 인증했습니다.", delay: 8000 },
        { sender: 'ai', text: "인증 완료되었습니다. 최근 이용하신 카드는 '올원 시럽카드'이며, 즉시 분실 정지 처리해 드리겠습니다. 정지 완료되었습니다.", delay: 10000 }
    ];

    useEffect(() => {
        let timers = [];
        if (isPlaying) {
            fullDemoLogs.forEach(log => {
                const timer = setTimeout(() => {
                    setChatLogs(prev => [...prev, log]);
                }, log.delay);
                timers.push(timer);
            });
            // Update scrub bar roughly
            const interval = setInterval(() => {
                setCurrentTime(prev => {
                    if (prev >= 12) {
                        clearInterval(interval);
                        setIsPlaying(false);
                        return 12;
                    }
                    return prev + 0.1;
                });
            }, 100);
            timers.push(interval);
        } else {
            setChatLogs([]);
            setCurrentTime(0);
        }
        return () => timers.forEach(t => clearTimeout(t));
    }, [isPlaying]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="aicall-page">
            {/* Hero Section */}
            <section className="aicall-hero">
                <div className="hero-content">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="badge">DPLab AI CALL</span>
                        <h1 className="hero-title">
                            단순한 응답을 넘어선 <br/>
                            <span className="text-gradient">완벽한 대화 설계</span>
                        </h1>
                        <p className="hero-subtitle">
                            24시간 365일 대기 없는 무결점 고객 경험. <br/>
                            금융권이 선택한 DPLab의 맞춤형 매니지드 서비스를 만나보세요.
                        </p>
                        <button className="primary-button cta-button" onClick={scrollToContact}>데모 신청하기 <ArrowRight size={22} style={{ marginLeft: '12px' }} /></button>
                    </motion.div>
                </div>
                {/* Visual abstract representation */}
                <div className="hero-visual">
                    <div className="voice-waves">
                        {[1, 2, 3, 4, 5, 6, 7].map(i => (
                            <motion.div 
                                key={i} 
                                className="wave-bar"
                                animate={{ height: [20, Math.random() * 100 + 50, 20] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Pain Point Section */}
            <section className="pain-points-section">
                <div className="section-container">
                    <h2 className="section-title">왜 DPLab의 AI CALL인가?</h2>
                    <div className="comparison-container">
                        <motion.div className="comparison-card bad" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="card-header">기존 챗봇/콜봇의 한계</div>
                            <ul>
                                <li>딱딱하고 어색한 기계음 🤖</li>
                                <li>시나리오 이탈 시 대답 불가 및 무한 대기 ⏳</li>
                                <li>금융 및 전문 용어에 대한 높은 오인식률 📉</li>
                            </ul>
                        </motion.div>
                        <div className="vs-badge">VS</div>
                        <motion.div className="comparison-card good glass-card" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="card-header">DPLab AI CALL</div>
                            <ul>
                                <li>전문 '대화 디자이너'가 설계하는 사람 같은 자연스러운 대화 🎭</li>
                                <li>이탈 상황을 부드럽게 방어하거나 즉각적인 상담원 연결 전환 🔄</li>
                                <li>현대카드/농협에서 검증된 압도적인 금융 도메인 인식률 📈</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section className="core-features-section">
                <div className="section-container">
                    <h2 className="section-title">Core Features</h2>
                    <div className="features-grid">
                        <motion.div className="feature-card glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <Mic size={36} className="feature-icon" color="var(--accent)" />
                            <h3>초자연적 음성 합성(TTS)</h3>
                            <p>기계적인 억양을 제거하고, 감정과 상황에 맞는 자연스러운 음성 톤을 실시간으로 합성합니다.</p>
                        </motion.div>
                        <motion.div className="feature-card glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "100px" }}>
                            <BrainCircuit size={36} className="feature-icon" color="var(--accent)" />
                            <h3>맞춤형 시나리오 설계</h3>
                            <p>기업의 비즈니스 톤앤매너에 맞춘 고도화된 대화 모델링 및 매니지드 서비스를 제공합니다.</p>
                        </motion.div>
                        <motion.div className="feature-card glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "200px" }}>
                            <ShieldCheck size={36} className="feature-icon" color="var(--accent)" />
                            <h3>금융보안 인프라 대응</h3>
                            <p>망분리 환경 완벽 대응 및 On-Premise 구축을 통해 고객의 민감한 데이터를 완벽하게 보호합니다.</p>
                        </motion.div>
                        <motion.div className="feature-card glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "300px" }}>
                            <BarChart2 size={36} className="feature-icon" color="var(--accent)" />
                            <h3>실시간 감정 및 의도 분석</h3>
                            <p>통화 중 고객의 스트레스 지수를 분석하여 유연하게 대처하거나 전문 상담원에게 인계합니다.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Engines Section */}
            <section className="core-engines-section">
                <div className="section-container">
                    <h2 className="section-title">AI CALL을 완벽하게 만드는 3대 엔진</h2>
                    <p className="section-subtitle">DPLab이 자체 개발한 AICC 핵심 솔루션 라인업</p>
                    <div className="suite-grid">
                        <motion.div className="suite-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <div className="suite-card-header">
                                <div className="suite-title-wrapper">
                                    <span className="category text-gradient">solution.1</span>
                                    <h3>DP-Chat</h3>
                                </div>
                                <div className="suite-icon"><MessageCircle size={32} color="var(--accent)" /></div>
                            </div>
                            <div className="suite-features">
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>고객 맞춤형 챗봇구축</h4><p>기업 고유의 최적화된 챗봇 구현</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>유연한 응답처리</h4><p>전문 대화 디자이너의 설계로 고품질 응답 구현</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>다양한 채널 통합연동</h4><p>웹, 모바일, 메신저 등 다채널 연동</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>멀티 챗봇 통합 관리 기능제공</h4><p>통합 플랫폼으로 운영요소의 직관적 설정 및 관리기능제공</p></div></div>
                            </div>
                        </motion.div>

                        <motion.div className="suite-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                            <div className="suite-card-header">
                                <div className="suite-title-wrapper">
                                    <span className="category text-gradient">solution.2</span>
                                    <h3>DP-AICall</h3>
                                </div>
                                <div className="suite-icon"><PhoneCall size={32} color="var(--accent)" /></div>
                            </div>
                            <div className="suite-features">
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>다양한 예외처리 지원</h4><p>묵음, DTMF, Timeout 등 입력방식의 다양화 및 예외처리와 Do not call(수신거부) 설정으로 유연성 향상</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>대규모 캠페인 운영 효율화</h4><p>자동발신설정, 대상리스트관리, 실시간 콜 현황 모니터링 기능 제공</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>AI의 원활한 API연동</h4><p>NLU, STT, TTS등 음성 AI기능과 기존 시스템과의 원활한 연계지원</p></div></div>
                            </div>
                        </motion.div>

                        <motion.div className="suite-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                            <div className="suite-card-header">
                                <div className="suite-title-wrapper">
                                    <span className="category text-gradient">solution.5</span>
                                    <h3>DP-OM</h3>
                                </div>
                                <div className="suite-icon"><PhoneOutgoing size={32} color="var(--accent)" /></div>
                            </div>
                            <div className="suite-features">
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>아웃바운드 콜 자동관리</h4><p>캠페인 생성, 등록, 실행까지 one-stop 콜 관리 기능 제공</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>발신금지 처리</h4><p>발신금지 대상 자동차단으로 민원 침해 관련 법적규제 대응</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>대규모 콜 처리 최적화</h4><p>대규모 콜의 효율적 운영을 위한 안정적인 시스템 제공</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>조건기반 대상 필터링</h4><p>동적인 템플릿 제공으로 캠페인별 맞춤 타겟 추출</p></div></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo Section */}
            <section className="demo-section">
                <div className="section-container">
                    <h2 className="section-title">Interactive Demo 체험</h2>
                    <p className="section-subtitle">실제 금융권에 적용된 수준의 빠르고 정확한 응답을 경험해 보세요.</p>
                    
                    <div className="demo-container glass">
                        <div className="demo-header">
                            <div className="caller-info">
                                <div className="avatar"><Mic /></div>
                                <div>
                                    <div className="caller-name">AI CALL 시뮬레이션</div>
                                    <div className="caller-scenario">시나리오: 농협은행 카드 분실 신고</div>
                                </div>
                            </div>
                            <button className="play-button" onClick={() => setIsPlaying(!isPlaying)}>
                                {isPlaying ? '⏹ 중지' : '▶ 데모 재생하기'}
                            </button>
                        </div>
                        <div className="chat-window">
                            {chatLogs.length === 0 && !isPlaying && (
                                <div className="empty-chat">데모를 재생하면 실시간 음성/텍스트 시뮬레이션이 시작됩니다.</div>
                            )}
                            {chatLogs.map((log, index) => (
                                <motion.div 
                                    key={index} 
                                    className={`chat-bubble ${log.sender}`}
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                >
                                    {log.text}
                                </motion.div>
                            ))}
                        </div>
                        {isPlaying && (
                            <div className="audio-scruber">
                                <div className="progress-bar">
                                    <div className="progress" style={{ width: `${(currentTime / 12) * 100}%` }}></div>
                                </div>
                                <div className="time">{currentTime.toFixed(1)}s / 12.0s</div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ROI Section */}
            <section className="roi-section">
                <div className="section-container">
                    <div className="roi-grid">
                        <div className="roi-stat">
                            <div className="stat-value text-gradient">60%</div>
                            <div className="stat-label">상담원 업무 하중 감소</div>
                        </div>
                        <div className="roi-stat">
                            <div className="stat-value text-gradient">300%</div>
                            <div className="stat-label">단순 문의 처리 속도 증가</div>
                        </div>
                        <div className="roi-stat">
                            <div className="stat-value text-gradient">Zero</div>
                            <div className="stat-label">고객 대기 시간</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <ContactSection />
        </div>
    );
};

export default AiCallPage;
