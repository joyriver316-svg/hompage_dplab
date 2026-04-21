import React from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, ArrowRight, Rss } from 'lucide-react';
import './TechInsights.css';

const TechInsights = ({ onOpenProposalModal }) => {
  const tistoryUrl = "https://knowlearn.tistory.com/";
  const youtubeUrl = "https://www.youtube.com/@DPLab"; // 예시

  const blogPosts = [
    {
      id: 1,
      category: "AI Technology",
      title: "LLM의 할루시네이션을 해결하는 지식그래프(Ontology)의 역할",
      date: "2026.04.10",
      link: tistoryUrl
    },
    {
      id: 2,
      category: "Case Study",
      title: "금융권 AICC 구축 시 고려해야 할 3가지 핵심 데이터 전략",
      date: "2026.03.25",
      link: tistoryUrl
    },
    {
      id: 3,
      category: "DPLab News",
      title: "놀런(KNOWLEARN) 오케스트라 업데이트: 워크플로우 자동화 가이드",
      date: "2026.03.12",
      link: tistoryUrl
    }
  ];

  return (
    <section className="tech-insights-section">
      <div className="section-container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Knowledge Sharing</h2>
          <p className="section-subtitle">디피랩의 선도적인 기술 지식과 연구 성과를 공유합니다.</p>
        </motion.div>

        <div className="insights-grid">
          {/* YouTube Featured Section */}
          <motion.div 
            className="youtube-featured glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="video-thumbnail">
              <img src="/youtube_thumbnail_mock.png" alt="DPLab YouTube" />
              <div className="play-overlay">
                <div className="play-button">
                  <Play size={32} fill="currentColor" />
                </div>
              </div>
              <div className="video-info">
                <span className="badge">Featured Video</span>
                <h3>DPLab: AI와 지식의 연결을 통한 비즈니스 혁신</h3>
              </div>
            </div>
            <div className="card-footer">
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="visit-link">
                YouTube 채널 방문하기 <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>

          {/* Tistory Blog Feed Section */}
          <motion.div 
            className="blog-feed glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="blog-header">
              <div className="blog-title-group">
                <Rss size={20} className="rss-icon" />
                <h3>Tech Blog</h3>
              </div>
              <a href={tistoryUrl} target="_blank" rel="noopener noreferrer" className="more-link">
                전체보기 <ArrowRight size={16} />
              </a>
            </div>
            
            <div className="posts-list">
              {blogPosts.map((post) => (
                <a key={post.id} href={post.link} target="_blank" rel="noopener noreferrer" className="post-item-link">
                  <div className="post-item">
                    <span className="post-category">{post.category}</span>
                    <h4 className="post-title">{post.title}</h4>
                    <span className="post-date">{post.date}</span>
                  </div>
                </a>
              ))}
            </div>

            <button 
              className="blog-cta-btn" 
              onClick={onOpenProposalModal}
            >
              <span>전체 구축사례 제안서 다운로드</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechInsights;
