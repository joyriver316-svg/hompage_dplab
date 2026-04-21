import React, { useCallback, useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from "@tsparticles/slim";
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import './HeroSection.css';

const HeroSection = ({ onOpenProposalModal }) => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesOptions = {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
            events: { onHover: { enable: true, mode: "grab" }, resize: true },
            modes: { grab: { distance: 150, links: { opacity: 0.5 } } }
        },
        particles: {
            color: { value: "#00D1FF" },
            links: { color: "#007BFF", distance: 150, enable: true, opacity: 0.3, width: 1 },
            move: { enable: true, speed: 1, direction: "none", random: false, straight: false, outModes: { default: "bounce" } },
            number: { density: { enable: true, width: 800 }, value: 70 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } }
        },
        detectRetina: true
    };

    return (
        <section id="home" className="hero-section">
            {init && <Particles id="tsparticles" options={particlesOptions} className="particles-bg" />}
            <div className="hero-content">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 1 }}
                    className="hero-inner"
                >
                    <h1 className="hero-title">
                        데이터를 읽는 기술을 넘어,<br/>
                        <span className="text-gradient">지식의 관계를 설계합니다.</span>
                    </h1>
                    <p className="hero-subtitle">
                        정형·비정형 통합 온톨로지 자동화 구축부터 AI 대화 시나리오 설계까지, <br/>
                        디피랩이 기업 지능화의 표준을 제시합니다.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/solution" className="btn-primary" style={{ textDecoration: 'none' }}>
                            <span>놀런 솔루션 바로가기</span>
                            <ArrowRight size={20} />
                        </Link>
                        <div 
                            className="btn-secondary glass" 
                            style={{ cursor: 'pointer' }}
                            onClick={onOpenProposalModal}
                        >
                            <FileText size={20} />
                            <span>구축 사례 제안서 받기</span>
                        </div>
                    </div>
                </motion.div>
            </div>
            
            <div className="scroll-indicator">
                <motion.div 
                    animate={{ y: [0, 10, 0] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="mouse-icon"
                />
            </div>
        </section>
    );
};

export default HeroSection;
