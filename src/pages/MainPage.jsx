import React from 'react';
import HeroSection from '../components/HeroSection';
import LogoMarquee from '../components/LogoMarquee';
import TechInsights from '../components/TechInsights';
import CoreBusiness from '../components/CoreBusiness';
import StrategySection from '../components/StrategySection';
import ContactSection from '../components/ContactSection';
import ProposalModal from '../components/ProposalModal';

const MainPage = () => {
  const [isProposalModalOpen, setIsProposalModalOpen] = React.useState(false);

  return (
    <div className="main-page">
      <HeroSection onOpenProposalModal={() => setIsProposalModalOpen(true)} />
      <LogoMarquee />
      <CoreBusiness />
      <StrategySection />
      <TechInsights onOpenProposalModal={() => setIsProposalModalOpen(true)} />
      <ContactSection />
      
      <ProposalModal 
        isOpen={isProposalModalOpen} 
        onClose={() => setIsProposalModalOpen(false)} 
      />
    </div>
  );
};

export default MainPage;
