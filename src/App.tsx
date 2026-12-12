import { useState } from 'react';
import { DifferentialsBar } from './components/DifferentialsBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { QuickTriageForm } from './components/QuickTriageForm';
import { ServicesSection } from './components/ServicesSection';
import { SocialProof } from './components/SocialProof';
import type { ServiceTabId } from './data/petsData';

export function App() {
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceTabId>('clinica');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C2526]">
      <a
        href="#conteudo-principal"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F5C54] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Header onSelectServiceTab={setActiveServiceTab} />

      <main id="conteudo-principal">
        <Hero />
        <DifferentialsBar />
        <ServicesSection
          activeTab={activeServiceTab}
          onSelectTab={setActiveServiceTab}
        />
        <SocialProof />
        <QuickTriageForm />
        <LocationSection />
      </main>

      <Footer onSelectServiceTab={setActiveServiceTab} />
    </div>
  );
}

export default App;
