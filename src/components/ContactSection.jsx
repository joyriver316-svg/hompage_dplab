import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './ContactSection.css';

const ContactSection = () => {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;
        const fd = new FormData(e.currentTarget);
        const payload = {
            form_type: 'dplab_contact',
            inquiry_type: fd.get('inquiryType') || '기타 문의',
            company_name: fd.get('companyName') || '',
            contact_person: fd.get('managerName') || '',
            phone: fd.get('contactNumber') || '-',
            email: fd.get('emailAddress') || '',
            inquiry_content: fd.get('inquiryContent') || '',
            additional_fields: {
                budget_range: fd.get('budgetRange') || '',
                timeline: fd.get('timeline') || '',
            },
            source: 'dplab.kr',
            referrer_url: typeof window !== 'undefined' ? window.location.href : null,
        };
        setSubmitting(true);
        setSubmitError(null);
        try {
            const res = await fetch('/api/consultations/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!res.ok) throw new Error(`서버 응답 오류 (HTTP ${res.status})`);
            setSubmitted(true);
        } catch (err) {
            setSubmitError(err.message || '전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="section-container">
                <motion.div
                    className="contact-card glass-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="contact-title">상담 신청</h2>
                    {submitted ? (
                        <div className="contact-success" style={{ padding: '32px 0', textAlign: 'center' }}>
                            <h3 style={{ marginBottom: '12px' }}>문의가 정상 접수되었습니다.</h3>
                            <p>영업일 기준 1~2일 내로 담당자가 연락드리겠습니다.</p>
                        </div>
                    ) : (
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="inquiryType">문의 유형 *</label>
                            <select id="inquiryType" name="inquiryType" className="form-control" defaultValue="솔루션 도입 문의">
                                <option value="솔루션 도입 문의">솔루션 도입 문의</option>
                                <option value="데모 신청">데모 시연 신청</option>
                                <option value="기술적 파트너십">기술/사업 파트너십</option>
                                <option value="기타 문의">기타 문의</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="companyName">회사명 *</label>
                            <input type="text" id="companyName" name="companyName" className="form-control" placeholder="회사명을 입력해주세요" required />
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label htmlFor="managerName">담당자명 *</label>
                                <input type="text" id="managerName" name="managerName" className="form-control" placeholder="이름을 입력해주세요" required />
                            </div>
                            <div className="form-group half">
                                <label htmlFor="contactNumber">연락처 *</label>
                                <input type="tel" id="contactNumber" name="contactNumber" className="form-control" placeholder="010-0000-0000" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="emailAddress">이메일 *</label>
                            <input type="email" id="emailAddress" name="emailAddress" className="form-control" placeholder="email@company.com" required />
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label htmlFor="budgetRange">예산범위 *</label>
                                <select id="budgetRange" name="budgetRange" className="form-control" required defaultValue="">
                                    <option value="" disabled>선택</option>
                                    <option value="~5천">~5천</option>
                                    <option value="5천~1억">5천~1억</option>
                                    <option value="1억~5억">1억~5억</option>
                                    <option value="5억~10억">5억~10억</option>
                                    <option value="10억~">10억~</option>
                                    <option value="미정">미정</option>
                                </select>
                            </div>
                            <div className="form-group half">
                                <label htmlFor="timeline">도입 예상 시기 *</label>
                                <select id="timeline" name="timeline" className="form-control" required defaultValue="">
                                    <option value="" disabled>선택</option>
                                    <option value="3개월내">3개월내</option>
                                    <option value="6개월내">6개월내</option>
                                    <option value="1년내">1년내</option>
                                    <option value="1년 이상">1년 이상</option>
                                    <option value="미정">미정</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="inquiryContent">문의 내용 *</label>
                            <textarea id="inquiryContent" name="inquiryContent" className="form-control" rows="5" placeholder="문의하실 내용을 상세히 적어주세요" required></textarea>
                        </div>

                        <div className="privacy-agreement">
                            <div className="agreement-header">
                                <label className="checkbox-container">
                                    <input type="checkbox" required />
                                    <span className="checkmark"></span>
                                    개인정보 수집 및 이용에 동의합니다.
                                </label>
                                <p className="agreement-subtext">
                                    만약 동의하지 않는 경우 일부 서비스 제공에 제한이 있을 수 있습니다. <span className="view-detail">자세히보기</span>
                                </p>
                            </div>
                            
                            <div className="privacy-table-wrapper">
                                <table className="privacy-table">
                                    <thead>
                                        <tr>
                                            <th>수집 및 이용목적</th>
                                            <th>수집하는 개인정보 항목</th>
                                            <th>보유 및 이용 기간</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                · 이용자 식별<br/>
                                                · 문의 응대 및 정보 제공
                                            </td>
                                            <td>
                                                · 소속/부서, 성함<br/>
                                                · 전화번호, 이메일
                                            </td>
                                            <td>
                                                · 수집 후 3년
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {submitError && (
                            <div className="form-error" style={{ marginBottom: '12px', color: '#d04444' }}>
                                {submitError}
                            </div>
                        )}
                        <button type="submit" className="submit-btn text-gradient-bg" disabled={submitting}>
                            {submitting ? '전송 중...' : '문의하기'}
                        </button>
                    </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
