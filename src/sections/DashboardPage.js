import React, { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import Footer from '../components/Footer';

const VIZ_URL = 'https://public.tableau.com/views/tableau_dashboard_17865907838710/ExecutiveOverview';
const EMBED_URL = `${VIZ_URL}?:showVizHome=no&:embed=true&:language=en-US&:display_count=yes`;

const DashboardPage = ({ onBack }) => {
  const [loaded, setLoaded] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [height] = useState(() => (window.innerWidth > 800 ? 900 : 1500));

  return (
    <>
      <header className="navbar-dark-custom py-3" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <Container className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <a href="#home" onClick={(e) => { e.preventDefault(); onBack(); }} className="fw-bold fs-4 d-flex align-items-center text-decoration-none" style={{ color: 'var(--color-text-light)' }}>
            <span className="text-accent me-2">📈</span> AnalystPortfolio
          </a>
          <Button variant="outline-light-custom" onClick={onBack}>
            ← Back to Portfolio
          </Button>
        </Container>
      </header>

      <main className="bg-light-section section-padding" style={{ minHeight: '100vh' }}>
        <Container>
          <div className="text-center mb-5">
            <div className="d-inline-block px-3 py-1 mb-3 small fw-bold text-uppercase"
                 style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: '20px' }}>
              <span className="text-accent me-2">■</span> Tableau Dashboard
            </div>
            <h2 className="display-4 fw-bold mb-3">UPI Payment <span className="text-accent">Analytics</span></h2>
            <p className="lead text-muted mx-auto mb-0" style={{ maxWidth: '700px' }}>
              Executive Overview — an interactive dashboard exploring UPI transaction trends and payment behavior.
            </p>
          </div>

          <div className="bg-white p-2 p-md-3 rounded-4 shadow-sm position-relative overflow-hidden"
               style={{ border: '1px solid var(--color-accent)' }}>
            {!loaded && (
              <div className="position-absolute top-0 start-0 w-100 h-100"
                   style={{ zIndex: 1, backgroundColor: '#fff' }}>
                {previewFailed ? (
                  <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                    <span className="fw-semibold">Loading interactive dashboard…</span>
                  </div>
                ) : (
                  <img src={`${process.env.PUBLIC_URL}/dashboard-preview.png`}
                       alt="Dashboard preview"
                       onError={() => setPreviewFailed(true)}
                       className="w-100 h-100"
                       style={{ objectFit: 'contain', cursor: 'pointer' }}
                       onClick={() => setPreviewFailed(true)} />
                )}
              </div>
            )}
            <iframe
              src={EMBED_URL}
              title="UPI Payment Analytics — Executive Overview"
              className="w-100 border-0"
              style={{ height: `${height}px` }}
              onLoad={() => setLoaded(true)}
              allowFullScreen
            />
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
};

export default DashboardPage;