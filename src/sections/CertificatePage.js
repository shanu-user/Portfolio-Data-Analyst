import React from 'react';
import { Container, Button } from 'react-bootstrap';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const CertificatePage = ({ certificate, onBack, onNavigate }) => {
  return (
    <div className="bg-light-section" style={{ minHeight: '100vh' }}>
      <Navigation onNavigate={onNavigate} />
      <main className="section-padding">
        <Container>
          <div className="mb-4">
            <Button variant="outline-custom" onClick={onBack}>
              ← Back to Portfolio
            </Button>
          </div>

          <div className="text-center mb-5">
            <div className="d-inline-block px-3 py-1 mb-3 small fw-bold text-uppercase"
                 style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: '20px' }}>
              <span className="text-accent me-2">■</span> Certificate
            </div>
            <h2 className="display-4 fw-bold mb-3">{certificate.title}</h2>
            <p className="lead text-muted mb-0">{certificate.issuer}</p>
          </div>

          <div className="bg-white p-2 p-md-3 rounded-4 shadow-sm"
               style={{ border: '1px solid var(--color-accent)' }}>
            <iframe
              src={`${process.env.PUBLIC_URL}/certificates/${certificate.file}`}
              title={certificate.title}
              className="w-100 rounded"
              style={{ height: '1100px', border: 0 }}
            />
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default CertificatePage;