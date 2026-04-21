import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Map, Compass, Sliders, Database, Link as LinkIcon, ExternalLink, ArrowRight } from 'lucide-react';
import './OntologyPage.css';

const OntologyPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Placeholder external URL for KNOWLEARN platform
    const knowlearnUrl = "https://knowlearn.com"; 

    return (
        <div className="ontology-page">
            {/* Hero Section */}
            <section className="ontology-hero">
                <div className="hero-content">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="badge">DPLab Ontology Automation</span>
                        <h1 className="hero-title">
                            잠들어 있던 기업의 데이터, <br/>
                            <span className="text-gradient">스스로 생각하는 지식</span>이 되다.
                        </h1>
                        <p className="hero-subtitle">
                            정형/비정형 데이터를 완벽히 연결하는 DPLab의 지식그래프 자동화 생태계, <br/>
                            <strong>KNOWLEARN</strong>을 소개합니다.
                        </p>
                    </motion.div>
                </div>
                {/* Visual abstract representation (Nodes connecting) */}
                <div className="hero-visual">
                    <div className="node-network">
                        <motion.div className="node center" animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3 }}></motion.div>
                        <motion.div className="node orbital o1" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }}><div className="dot"></div></motion.div>
                        <motion.div className="node orbital o2" animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }}><div className="dot"></div></motion.div>
                        <motion.div className="node orbital o3" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }}><div className="dot"></div></motion.div>
                    </div>
                </div>
            </section>

            {/* The KNOWLEARN Universe */}
            <section className="knowlearn-universe-section">
                <div className="section-container">
                    <div className="section-header center">
                        <h2 className="section-title">The KNOWLEARN Universe</h2>
                        <p className="section-subtitle">DPLab이 완성한 3가지 지식그래프 플랫폼 라인업</p>
                    </div>

                    <div className="universe-grid">
                        <motion.div className="product-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <div className="product-icon"><Map size={40} color="var(--accent)" /></div>
                            <h3>KNOWLEARN Map</h3>
                            <p className="product-desc">놀런맵</p>
                            <p className="product-detail">분산된 데이터를 시각적인 지식그래프로 직관적으로 매핑하고 시각화하는 기반 솔루션입니다.</p>
                            <a href={knowlearnUrl} target="_blank" rel="noopener noreferrer" className="external-link-btn text-gradient">
                                놀런맵 구경하기 <ExternalLink size={16} />
                            </a>
                        </motion.div>

                        <motion.div className="product-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                            <div className="product-icon"><Compass size={40} color="var(--accent)" /></div>
                            <h3>KNOWLEARN Explore</h3>
                            <p className="product-desc">놀런 익스플로어</p>
                            <p className="product-detail">구축된 온톨로지 위에서 자유롭게 질문하고 탐색하며 숨겨진 인사이트를 도출하는 AI 검색 솔루션입니다.</p>
                            <a href={knowlearnUrl} target="_blank" rel="noopener noreferrer" className="external-link-btn text-gradient">
                                익스플로어 체험하기 <ExternalLink size={16} />
                            </a>
                        </motion.div>

                        <motion.div className="product-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                            <div className="product-icon"><Sliders size={40} color="var(--accent)" /></div>
                            <h3>KNOWLEARN Orchestra</h3>
                            <p className="product-desc">놀런 오케스트라</p>
                            <p className="product-detail">기업의 다양한 외부 소스와 사내 데이터를 지휘자처럼 통합 관리 및 제어하는 파이프라인 솔루션입니다.</p>
                            <a href={knowlearnUrl} target="_blank" rel="noopener noreferrer" className="external-link-btn text-gradient">
                                오케스트라 도입 문의 <ExternalLink size={16} />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Engines Section */}
            <section className="core-engines-section">
                <div className="section-container">
                    <div className="section-header left">
                        <h2 className="section-title">KNOWLEARN을 탄생시킨 DPLab의 원천 기술</h2>
                        <p className="section-subtitle">데이터 지능화를 뒷받침하는 강력한 인프라 엔진</p>
                    </div>

                    <div className="engines-display">
                        <motion.div className="engine-card glass-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="engine-header">
                                <Database size={32} color="var(--accent)" className="engine-icon" />
                                <h3>DP-RAG</h3>
                            </div>
                            <div className="engine-body">
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>지식-RAG 분리 구조 설계</h4><p>동일한 지식으로 다양한 RAG설계</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>유연한 Parser 선택 기능</h4><p>HTML, PDF, word, Markdown 등 다양한 문서포맷 적합 지원</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>질문-답변의 벡터화</h4><p>생성한 질의응답set 벡터 DB화로 다채로운 질의 수용가능</p></div></div>
                            </div>
                        </motion.div>

                        <div className="engine-connector">
                            <ArrowRight size={32} color="var(--text-muted)" className="connector-icon" />
                        </div>

                        <motion.div className="engine-card glass-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                            <div className="engine-header">
                                <LinkIcon size={32} color="var(--accent)" className="engine-icon" />
                                <h3>DP-Link</h3>
                            </div>
                            <div className="engine-body">
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>자동 데이터 변환처리</h4><p>Fixed format과 JSON간 변환의 자동수행</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>유연한 데이터 처리</h4><p>char, int, string 변환 및 배열, 계층적 구조 지원</p></div></div>
                                <div className="feature-item"><div className="bullet">❖</div><div className="feature-text"><h4>EAI기능 제공</h4><p>미들웨어 없이 이기종 시스템간 원활한 데이터 연계</p></div></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Big Gateway CTA */}
            <section className="gateway-cta-section">
                <div className="section-container">
                    <motion.div className="cta-box glass" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                        <h2>당신의 데이터 비즈니스를 완전히 바꿀 플랫폼</h2>
                        <p>KNOWLEARN 생태계 전체를 직접 탐색하고, 놀라운 인사이트를 발견해 보세요.</p>
                        <a href={knowlearnUrl} target="_blank" rel="noopener noreferrer" className="big-gateway-btn">
                            KNOWLEARN 공식 사이트로 이동하기 ↗
                        </a>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default OntologyPage;
