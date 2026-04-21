import React from 'react';
import { motion } from 'framer-motion';
import { Binoculars, Users, Zap, TrendingUp, Heart, Rocket, Lightbulb } from 'lucide-react';
import './CompanyPage.css';

const CompanyPage = () => {
  const historyData = [
    { date: "2026.03", desc: "특허출원 : 온톨로지 지식 그래프 기반 동적 프롬프트를 통한 응답 제공 방법 및 장치", isHighlight: true },
    { date: "2026.02 ~ 2026.05", desc: "Park & Play 온톨로지 기반 데이터 포털 구축" },
    { date: "2025.12 ~ 2026.03", desc: "화장품 온톨로지 기반 데이터 포털 구축" },
    { date: "2025.10 ~ 2026.01", desc: "롯데카드 AI 채권 고도화" },
    { date: "2025.09 ~ 2026.02", desc: "NH 대화형 생체인식 STM 서비스 구축" },
    { date: "2025.05 ~ 2025.09", desc: "미래에셋생명 차세대 시스템 구축" },
    { date: "2025.06 ~ 2025.08", desc: "스마트도서관 장애접수 AICall" },
    { date: "2025. 02", desc: "데이터바우처 공급기업 지정" },
    { date: "2025.04 ~ 2025.05", desc: "농협 AICC BMT" },
    { date: "2024.11 ~ 2024.12", desc: "종로구시설관리공단 AI챗봇 서비스 구축" },
    { date: "2024.08 ~ 2024.09", desc: "구로구시설관리공단 AI챗봇 서비스 구축" },
    { date: "2024.06 ~ 2024.08", desc: "현대카드 AI 음성봇 고도화" },
    { date: "2024.02 ~ 2024.11", desc: "SK증권 대화형 챗봇 고도화 구축" },
    { date: "2023.09 ~ 2023.12", desc: "롯데카드 채권 AI 상담시스템 구축" },
    { date: "2023.04 ~ 2023.11", desc: "SK증권 챗봇 2.0" },
    { date: "2022.12 ~ 2023.08", desc: "KB카드 FCC TA구축사업" },
    { date: "2022.06 ~ 2023.02", desc: "SK증권 AICC 시스템 구축" },
    { date: "2022.03 ~ 2022.10", desc: "차세대 OSS 시스템 구축DT" },
    { date: "2022.01 ~ 2022.01", desc: "미래에셋생명 아웃바운드 콜봇 프로젝트" },
    { date: "2021.07 ~ 2021.12", desc: "현대카드/캐피탈 AI 음성봇 구축(1차)" },
    { date: "2021.10 ~ 2022.01", desc: "KAI챗봇 시나리오 통합 및 인터페이스 구축" }
  ];

  const groupedHistory = historyData.reduce((acc, item) => {
    const year = item.date.trim().substring(0, 4);
    if (!acc[year]) acc[year] = [];
    acc[year].push(item);
    return acc;
  }, {});
  const sortedYears = Object.keys(groupedHistory).sort((a, b) => b - a);

  const steps = [
    {
      icon: <Binoculars size={32} />,
      title: "Discover",
      desc: "호의적 탐구",
      detail: "현상 뒤에 숨겨진 본질을 끊임없이 탐구합니다. 고객이 당면한 데이터 문제를 다각도에서 분석하여, 가장 창의적이고 실질적인 해답을 찾아내는 것을 목표로 합니다."
    },
    {
      icon: <Users size={32} />,
      title: "Collaborate",
      desc: "지적 공유와 협력",
      detail: "파편화된 정보가 온톨로지를 통해 지식이 되듯, 개인의 전문성을 팀의 지성으로 결합합니다. 투명한 지식 공유를 통해 복잡한 비즈니스 로직을 완벽하게 구현하는 협력 생태계를 유지합니다."
    },
    {
      icon: <Zap size={32} />,
      title: "Innovate",
      desc: "도전과 실무적 혁신",
      detail: "이론에 머물지 않는 '실행 가능한 혁신'을 추구합니다. 자동화된 온톨로지 구축과 같이 기술적 난제가 있는 영역에 끊임없이 도전하며, 실무 환경을 개선하는 구체적인 성과를 만들어냅니다."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Grow",
      desc: "주도적 직무 역량 성장",
      detail: "개인의 전문성 향상이 곧 솔루션의 진화로 이어진다고 믿습니다. 최신 AI 트렌드와 기술적 한계를 넘어서기 위해 주도적으로 학습하며, 어제보다 더 나은 비즈니스 가치를 제공하기 위해 성장합니다."
    },
    {
      icon: <Heart size={32} />,
      title: "Empower",
      desc: "동반 성장과 신뢰",
      detail: "기술을 통해 고객과 구성원 모두에게 권한을 부여합니다. 우리의 솔루션이 기업의 의사결정을 돕고, 구성원들이 전문가로서 자부심을 느낄 수 있도록 서로를 지지하며 동반 성공을 일구어냅니다."
    },
  ];

  return (
    <div className="company-page">
      <section className="company-hero-section">
        <div className="container company-hero-container">
          <motion.div className="company-hero-image" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <img src="/company_top_banner.png" alt="신뢰할 수 있는 데이터로 완성하는 AI 대화의 표준" />
          </motion.div>
          <motion.div className="company-hero-text" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="c-heading" style={{ fontSize: '2.8rem', wordBreak: 'keep-all', margin: 0 }}>신뢰할 수 있는 데이터로<br />완성하는 AI 대화의 표준</h1>
          </motion.div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="c-heading">회사소개</h1>
            <h2 className="c-subheading">Growing with Employees, Customers, and Society</h2>
            <p className="c-desc" style={{ textAlign: 'left', wordBreak: 'keep-all' }}>
              디피랩(DPLab)은 데이터의 단순한 나열을 넘어 지식의 유기적인 관계를 설계하는 지능형 데이터 및 AI 대화 모델 전문 기업입니다.
              <br /><br />
              우리는 기업 내부에 방치된 방대한 비정형 문서와 정형 데이터를 온톨로지 자동화 기술로 자산화하며, 이를 통해 할루시네이션(환각 현상) 없는 정교한 AI 에이전트 환경을 구축합니다. 현대카드, 농협은행 등 국내 최고 수준의 금융권 레퍼런스를 통해 검증된 AI 시나리오 설계 능력과 독보적인 지능형 전처리 솔루션 '놀런(KNOWLEARN)'을 결합하여, 기업이 직면한 복잡한 업무를 스스로 사고하고 수행하는 진정한 의미의 'AI 비즈니스 파이프라인'을 실현합니다.
              <br /><br />
              단순한 기술 공급자를 넘어, 기업의 휴면 데이터를 살아있는 지식 인프라로 탈바꿈시키는 최고의 AI Transformation 파트너로서 새로운 지식 산업의 표준을 제시하겠습니다.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="greeting-section">
        <div className="container">
          <h2 className="c-heading" style={{ marginBottom: '15px' }}>대표 인사말</h2>
          <h3 className="c-subheading" style={{ marginBottom: '40px' }}>"단호한 기술적 의사결정과 유연한 지식 공유로 기업 AI의 정답을 제시합니다."</h3>
          <motion.div className="greeting-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="greeting-content">
              <p>
                디피랩은 고객사의 비즈니스 혁신을 위해 명확한 기술적 방향을 설정하는 '수직적 책임'과 최적의 솔루션을 도출하기 위해 치열하게 소통하는 '수평적 협력'이 공존하는 기술 전문가 집단입니다. 우리는 구성원 개개인의 실력이 기술적 권위가 되는 문화를 지향하며, 누군가의 눈치가 아닌 철저한 데이터와 논리에 근거해 최선의 해답을 찾아냅니다.
              </p>
              <br />
              <p>
                디피랩이 추구하는 성장의 속도는 곧 고객사가 체감하는 혁신의 속도와 맞닿아 있습니다. 모든 팀원이 최신 기술을 무한히 흡수하며 전문가로서 빠르게 도약하는 이유는, 우리가 제공하는 지능형 솔루션이 기업의 핵심 자산이 된다는 막중한 책임감을 공유하고 있기 때문입니다.
              </p>
              <br />
              <p>
                우리는 개인의 탁월함을 넘어선 '팀워크의 시너지'가 가장 강력한 기술력을 만든다고 믿습니다. 상호 존중과 긍정적인 영향력을 바탕으로 한 견고한 조직 문화는 외부의 흔들림에도 고객사와의 약속을 완벽히 이행하는 디피랩만의 핵심 동력입니다. 성장에 몰입하는 전문가들이 즐겁게 혁신을 일구는 이곳에서, 디피랩은 귀사의 미래를 함께 바꿀 가장 신뢰할 수 있는 기술 파트너가 되겠습니다.
              </p>
            </div>
            <div className="greeting-image">
              <img src="/ceo_greeting_illustration.png" alt="협력과 결단" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="vision-mission-section">
        <div className="container">
          <h2 className="c-heading text-center">비전 및 미션</h2>
          <div className="vm-cards">
            <motion.div className="vm-card glass-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="vm-icon"><Rocket size={48} color="var(--secondary)" /></div>
              <h3>Vision</h3>
              <p>AI 시대의 지식 인프라 표준을 만들어<br />모든 기업이 AI의 혜택을 누릴 수 있는 세상을 만듭니다</p>
            </motion.div>
            <motion.div className="vm-card glass-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="vm-icon"><Lightbulb size={48} color="var(--secondary)" /></div>
              <h3>Mission</h3>
              <p>자동화된 지식지도 구축 기술로<br />LLM 프로젝트의 성공률을 혁신적으로 높입니다</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="core-values-section">
        <div className="container">
          <h2 className="c-heading text-center">핵심 가치</h2>
          <div className="cv-cards">
            {['혁신', '전문성', '고객 중심', '신뢰'].map((val, idx) => {
              const descs = [
                "끊임없는 기술 혁신으로\nAI 시대를 선도합니다",
                "LLM과 지식 그래프 분야의\n깊은 전문성을 보유합니다",
                "고객의 성공이 우리의\n성공이라는 믿음으로 협력합니다",
                "투명하고 신뢰할 수 있는\n기술과 서비스를 제공합니다"
              ];
              return (
                <motion.div
                  className="cv-card glass-card"
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <h4 className="text-gradient">{val}</h4>
                  <p>{descs[idx]}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cycle-section">
        <div className="container">
          <h2 className="c-heading" style={{ marginBottom: '15px' }}>조직문화</h2>
          <h3 className="c-subheading" style={{ marginBottom: '40px' }}>기술과 사람이 함께 시너지를 높이는 선순환</h3>
          <div className="cycle-card glass-card">
            <p className="c-desc" style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '800px', margin: '0 auto 60px' }}>
              디피랩은 단순한 효율을 넘어, 구성원의 성장이 곧 고객사의 가치 창출로 이어지는 '지식 선순환'의 문화를 지향합니다.
            </p>
            <div className="culture-path">
              <div className="steps-container">
                {steps.map((step, idx) => (
                  <motion.div 
                    className="culture-step-item" 
                    key={idx}
                    initial="initial"
                    whileHover="hover"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="step-content-wrapper">
                      <div className="step-visual">
                        <div className="step-icon-inner">{step.icon}</div>
                        {idx < steps.length - 1 && <div className="step-line-connector"></div>}
                      </div>
                      <div className="step-text-content">
                        <h4>{step.title}</h4>
                        <span className="step-label">{step.desc}</span>
                        
                        <motion.div 
                          className="step-detail-tooltip"
                          variants={{
                            initial: { opacity: 0, y: 10, pointerEvents: 'none' },
                            hover: { opacity: 1, y: 0, pointerEvents: 'auto' }
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <p>{step.detail}</p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="history-section">
        <div className="container">
          <h2 className="c-heading text-center" style={{ marginBottom: '60px' }}>연혁</h2>
          <div className="timeline-container">
            {sortedYears.map((year, yIdx) => (
              <div key={year} className="timeline-year-group">
                <motion.div
                  className="timeline-year-marker"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <div className="year-badge-wrapper">{year}</div>
                </motion.div>

                {groupedHistory[year].map((item, idx) => (
                  <motion.div
                    className={`timeline-item ${item.isHighlight ? 'highlight-item' : ''}`}
                    key={`${year}-${idx}`}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx % 5) * 0.1 }}
                  >
                    <div className={`timeline-date ${item.isHighlight ? 'highlight-text' : 'text-gradient'}`}>{item.date}</div>
                    <div className={`timeline-dot ${item.isHighlight ? 'highlight-dot' : ''}`}></div>
                    <div className={`timeline-desc glass-card ${item.isHighlight ? 'highlight-desc' : ''}`}>
                      {item.desc}
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyPage;
