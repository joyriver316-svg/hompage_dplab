import React, { useState } from 'react';
import { MessageSquareMore, ArrowUp, X } from 'lucide-react';
import './FloatingWidget.css';

const FloatingWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleForm = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="floating-widget-wrapper">
      {isOpen && (
        <div className="inquiry-form-card">
          <div className="inquiry-header">
            <h3>AI 솔루션 문의하기</h3>
          </div>
          <div className="inquiry-body">
            <div className="form-group">
              <input type="text" placeholder="회사명*" />
            </div>
            <div className="form-group">
              <input type="text" placeholder="이름*" />
            </div>
            <div className="form-group">
              <input type="text" placeholder="직급*" />
            </div>
            <div className="form-group">
              <input type="text" placeholder="연락처*" />
            </div>
            <div className="form-group">
              <input type="email" placeholder="회사 이메일*" />
            </div>
            <div className="form-group">
              <textarea placeholder="문의내용 입력*" rows="4"></textarea>
              <div className="char-count"><span className="count-active">0</span>/500</div>
            </div>
            <div className="consent-group">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>아래 모든 내용에 동의합니다.</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>(필수) <a href="#" className="link-text">개인정보 수집 및 이용</a>에 동의합니다.</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>(선택) DPLab 솔루션 및 이벤트 정보 제공을 위한 마케팅 정보 수신에 동의합니다.</span>
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="floating-buttons">
        <button 
          className="fab fab-primary" 
          onClick={toggleForm}
        >
          {isOpen ? <X size={28} /> : <MessageSquareMore size={28} />}
        </button>
        <button className="fab fab-secondary" onClick={scrollToTop}>
          <ArrowUp size={28} color="#77808c" />
        </button>
      </div>
    </div>
  );
};

export default FloatingWidget;
