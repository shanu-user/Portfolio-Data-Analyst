import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import DashboardPage from './sections/DashboardPage';
import CertificatePage from './sections/CertificatePage';

function App() {
  const [view, setView] = useState('home');
  const [certificate, setCertificate] = useState(null);

  const openDashboard = () => {
    setView('dashboard');
    window.scrollTo(0, 0);
  };

  const openCertificate = (cert) => {
    setCertificate(cert);
    setView('certificate');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const navigateHome = (hash) => {
    setView('home');
    window.scrollTo(0, 0);
    setTimeout(() => {
      if (hash && hash !== '#home') {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (view === 'dashboard') {
    return <DashboardPage onBack={goHome} />;
  }

  if (view === 'certificate') {
    return <CertificatePage certificate={certificate} onBack={goHome} onNavigate={navigateHome} />;
  }

  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About onOpenCertificate={openCertificate} />
      <Projects onOpenDashboard={openDashboard} />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
