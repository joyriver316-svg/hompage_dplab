import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckCircle, Maximize } from 'lucide-react';
import './StrategySection.css';

const StrategySection = () => {
  const steps = [
    {
      num: "01",
      icon: <Compass size={32} color="var(--accent)" />,
      title: "KNOWLEARN MAP",
      subtitle: "자동화",
      desc: "정형(DB/CSV) 및 비정형(문서) 데이터에서 지식 관계를 스스로 추출하고 그래프 DB를 자동 생성합니다."
    },
    {
      num: "02",
      icon: <CheckCircle size={32} color="var(--accent)" />,
      title: "KNOWLEARN EXPLORE",
      subtitle: "검증 (Human-in-the-loop)",
      desc: "자동화된 지식을 도메인 전문가가 직접 확인·수정하여 산업 특화형 지식으로 고도화합니다."
    },
    {
      num: "03",
      icon: <Maximize size={32} color="var(--accent)" />,
      title: "KNOWLEARN ORCHESTRA",
      subtitle: "실행",
      desc: "검증된 지식을 바탕으로 지능형 에이전트가 복합적이고 정교한 업무를 자율적으로 수행합니다."
    }
  ];

  return (
    <section className="strategy-section">
      <div className="section-container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title">The <span className="text-gradient">KNOWLEARN</span> Strategy</h2>
          <p className="section-subtitle">가장 완벽한 AI 두뇌 구축을 위한 3단계 통합 솔루션</p>
        </motion.div>
        
        <div className="strategy-steps">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className="step-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="step-num">{step.num}</div>
              <div className="step-content glass-card">
                 <div className="step-header">
                   <div className="step-icon">{step.icon}</div>
                   <div className="step-title-wrap">
                     <h3>{step.title}</h3>
                     <span className="step-badge">{step.subtitle}</span>
                   </div>
                 </div>
                 <p>{step.desc}</p>
                 <div className="step-connector"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
