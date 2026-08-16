import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-light-section border-top">
      <Container>
        <Row className="gx-5">
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="mb-5">
              <p className="text-accent text-uppercase small fw-bold mb-3" style={{ letterSpacing: '1px' }}>Let's Connect</p>
              <h2 className="display-4 fw-bold mb-4">Let's Build Something <span className="text-accent">Insightful.</span></h2>
              <p className="lead text-muted">
                I thrive at the intersection of data engineering and business strategy. Whether you're looking to untangle complex datasets or tell a compelling story through visualization, I’m ready to collaborate on your next high-impact project.
              </p>
            </div>
            
            <div className="d-flex align-items-center">
              <span className="text-accent me-2 fs-5">●</span>
              <span className="text-muted small fw-semibold">Open to full-time Data Analyst roles & internships</span>
            </div>
          </Col>
          
          <Col lg={6}>
            <Row className="g-3">
              <Col sm={6}>
                <Card as="a" href="https://www.linkedin.com/in/sachinnandanwar" target="_blank" rel="noreferrer"
                      className="border-0 shadow-sm h-100 bg-card p-4 rounded-4 position-relative text-decoration-none hover-card">
                  <div className="position-absolute top-0 end-0 p-3 text-muted">↗</div>
                  <div className="mb-4 fs-3 text-dark">👥</div>
                  <p className="small text-muted fw-bold mb-1">Professional</p>
                  <h4 className="fw-bold m-0 text-dark">LinkedIn</h4>
                </Card>
              </Col>
              <Col sm={6}>
                <Card as="a" href="https://www.github.com/shanu-user" target="_blank" rel="noreferrer"
                      className="border-0 shadow-sm h-100 bg-card p-4 rounded-4 position-relative text-decoration-none hover-card">
                  <div className="position-absolute top-0 end-0 p-3 text-muted">↗</div>
                  <div className="mb-4 fs-3 text-dark">💻</div>
                  <p className="small text-muted fw-bold mb-1">Technical</p>
                  <h4 className="fw-bold m-0 text-dark">GitHub</h4>
                </Card>
              </Col>
              <Col sm={12}>
                <Card className="border-0 shadow-sm h-100 p-4 rounded-4 text-center d-flex justify-content-center align-items-center text-white" style={{ backgroundColor: 'var(--color-accent)' }}>
                  <div className="fs-1 mb-2">☕</div>
                  <p className="m-0 fw-semibold">Based in<br/>Bengaluru, India</p>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
