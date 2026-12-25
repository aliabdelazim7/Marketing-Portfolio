import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Decisions } from './components/Decisions';
import { CaseDialog } from './components/CaseDialog';
import { Trust } from './components/Trust';
import { Returns } from './components/Returns';
import { Calculator } from './components/Calculator';
import { HowIWork } from './components/HowIWork';
import { Questions } from './components/Questions';
import { Voices } from './components/Voices';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { MobileBar } from './components/MobileBar';

export const App: React.FC = () => {
  const [openCase, setOpenCase] = useState<string | null>(null);

  return (
    <LanguageProvider>
      <Header />
      <main id="main">
        <Hero onOpen={setOpenCase} />
        <Work onOpen={setOpenCase} />
        <Decisions onOpen={setOpenCase} />
        <Trust />
        <Returns onOpen={setOpenCase} />
        <Voices />
        <HowIWork />
        <Questions />
        <Calculator />
        <Experience />
        <Contact />
      </main>
      <MobileBar />
      <CaseDialog id={openCase} onClose={() => setOpenCase(null)} />
    </LanguageProvider>
  );
};

export default App;
