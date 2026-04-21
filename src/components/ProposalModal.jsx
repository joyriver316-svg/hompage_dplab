import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';
import './ProposalModal.css';

const ProposalModal = ({ isOpen, onClose }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulating submission
        setTimeout(() => {
            setIsSubmitted(true);
        }, 800);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-overlay" onClick={onClose}>
                    <motion.div 
                        className="modal-content glass-card"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="modal-close" onClick={onClose}>
                            <X size={24} />
                        </button>

                        {!isSubmitted ? (
                            <div className="modal-form-container">
                                <div className="modal-header">
                                    <h2 className="text-gradient">구축 사례 제안서 신청</h2>
                                    <p>성공적인 AI 도입을 위한 업종별 레퍼런스와 구축 전략이 담긴 제안서를 보내드립니다.</p>
                                </div>

                                <form className="modal-form" onSubmit={handleSubmit}>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>이름 *</label>
                                            <input type="text" placeholder="홍길동" required />
                                        </div>
                                        <div className="form-group">
                                            <label>직장 이메일 *</label>
                                            <input type="email" placeholder="name@company.com" required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>회사명 *</label>
                                        <input type="text" placeholder="디피랩" required />
                                    </div>
                                    <div className="form-group">
                                        <label>관심 솔루션 *</label>
                                        <select required defaultValue="">
                                            <option value="" disabled>솔루션을 선택하세요</option>
                                            <option value="aicall">AI Call (AICC)</option>
                                            <option value="ontology">Ontology Automation</option>
                                            <option value="total">전체 구축 사례</option>
                                        </select>
                                    </div>
                                    <button type="submit" className="submit-btn text-gradient-bg">
                                        <span>제안서 받기</span>
                                        <Send size={18} />
                                    </button>
                                </form>
                                <p className="form-note">입력하신 이메일로 제안서 PDF 다운로드 링크가 즉시 발송됩니다.</p>
                            </div>
                        ) : (
                            <motion.div 
                                className="success-container"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <CheckCircle2 size={64} color="var(--accent)" />
                                <h3>발송 완료!</h3>
                                <p>입력하신 이메일로 구축 사례 제안서가 성공적으로 발송되었습니다.<br/>잠시 후 메일을 확인해 주세요.</p>
                                <button className="btn-close-success" onClick={onClose}>닫기</button>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProposalModal;
