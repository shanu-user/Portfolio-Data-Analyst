import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import SectionHeader from '../components/SectionHeader';

const certificates = [
  { title: 'Python for Data Science', issuer: '360DigiTMG', file: 'python-data-science.pdf', icon: '🐍' },
  { title: 'MySQL for Data Science', issuer: '360DigiTMG', file: 'mysql-data-science.pdf', icon: '🗄️' },
  { title: 'Power BI for Data Analytics & Visualization', issuer: '360DigiTMG', file: 'powerbi-analytics.pdf', icon: '📊' },
  { title: 'Data Science Internship', issuer: 'The Developers Arena', file: 'data-science-intern.pdf', icon: '💼' }
];

const About = ({ onOpenCertificate }) => {
  return (
    <section id="about" className="section-padding bg-light-section">
      <Container>
        <Row className="gx-5 align-items-center">
          <Col lg={5} className="mb-5 mb-lg-0">
            <div className="bg-card rounded overflow-hidden" style={{ height: '500px', width: '100%' }}>
              <img
                src={`${process.env.PUBLIC_URL}/profile.JPG`}
                alt="Sachin Nandanwar"
                className="w-100 h-200"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </Col>
          
          <Col lg={7} className="ps-lg-5">
            <SectionHeader 
              subtitle="ABOUT ME" 
              title={<>Turning raw <span className="text-accent fst-italic">signal</span> into actionable <span className="text-accent">strategy</span>.</>}
            />
            
            <p className="mb-4">
              As an early-career data analyst, I bridge the gap between technical complexity and business clarity. My approach is rooted in <strong>data storytelling</strong>—not just presenting numbers, but uncovering the stories that drive growth and operational efficiency.
            </p>
            <p className="mb-5">
              I enjoy analytical problem-solving and expanding my technical toolkit with every project. My goal is to deliver clear, reproducible analyses that turn raw data into decisions teams can confidently act on.
            </p>
            
            <h4 className="fw-bold mb-4">Technical Arsenal</h4>
            <Row className="g-3 mb-5">
              {['Python', 'SQL', 'Tableau', 'MS Excel', 'Power BI', 'Pandas/NumPy'].map((skill, index) => (
                <Col sm={4} xs={6} key={index}>
                  <Card className="minimal-card shadow-sm">
                    <Card.Body className="p-3 text-center">
                      <span className="fw-semibold small">{skill}</span>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <h4 className="fw-bold mb-4">Certifications</h4>
            <div className="d-flex flex-column gap-3 mb-5">
              {certificates.map(cert => (
                <Card key={cert.file} className="minimal-card shadow-sm border-0 bg-card"
                      role="button" style={{ cursor: 'pointer' }}
                      onClick={() => onOpenCertificate && onOpenCertificate(cert)}>
                  <Card.Body className="p-4 d-flex align-items-center">
                    <div className="me-3 fs-3 text-accent">{cert.icon}</div>
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1">{cert.title}</h6>
                      <p className="mb-0 small text-muted">{cert.issuer} • View Certificate →</p>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
            
            <div className="d-flex gap-3 mt-4 flex-wrap">
              <Button variant="primary-custom" href={`${process.env.PUBLIC_URL}/resume.pdf`} download>Download CV</Button>
              <Button variant="outline-custom" href="#portfolio">View Projects</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
