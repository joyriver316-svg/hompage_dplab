import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import BridgePage from './pages/BridgePage';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWidget from './components/FloatingWidget';
import CompanyPage from './pages/CompanyPage';
import AiCallPage from './pages/AiCallPage';
import OntologyPage from './pages/OntologyPage';
import AxAgentPage from './pages/AxAgentPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/solution" element={<BridgePage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/business/aicall" element={<AiCallPage />} />
            <Route path="/business/ontology" element={<OntologyPage />} />
            <Route path="/business/ax-agent" element={<AxAgentPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWidget />
      </div>
    </Router>
  );
}

export default App;
