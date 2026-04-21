import { ExternalLink, BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="footer-container">
        <div className="footer-info">
          <Link to="/" className="footer-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <BrainCircuit size={24} color="var(--accent)" />
            <span className="logo-text">DPLab</span>
          </Link>
          <p className="footer-company">(주)디피랩</p>
          <p>서울특별시 영등포구 국제금융로8길 34, 1308호</p>
          <p>사업자등록번호: 105-87-63301</p>
          <p className="copyright">© {new Date().getFullYear()} DPLab Inc. All rights reserved.</p>
        </div>
        <div className="footer-links">
          <h4>Family Site</h4>
          <a href="http://knowlearn.kr/" target="_blank" rel="noopener noreferrer" className="family-link">
            KNOWLEARN (놀런) <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
