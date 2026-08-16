import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import TechPill from '../components/TechPill';

const Hero = () => {
  return (
    <section id="home" className="bg-dark-section section-padding" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <div className="d-inline-block px-3 py-1 mb-4 small fw-bold" style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px' }}>
              <span className="text-accent me-2">●</span> OPEN TO WORK — DATA ANALYST
            </div>
            
            <h1 className="display-3 fw-bold mb-3">Sachin Nandanwar</h1>
            <h2 className="display-4 fw-bold text-accent mb-4">Turning Raw Data into Actionable Insights</h2>
            
            <p className="lead text-light opacity-75 mx-auto mb-5" style={{ maxWidth: '600px' }}>
              A results-driven data analyst with a passion for uncovering stories hidden in complex datasets. Specializing in Python, SQL, and interactive visualizations to drive strategic decisions.
            </p>
            
            <div className="d-flex justify-content-center gap-3 mb-5">
              <Button variant="primary-custom" href="#portfolio" size="lg">Explore Projects →</Button>
              <Button variant="outline-light-custom" href="#resume" size="lg">View Resume</Button>
            </div>
            
            <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="small text-uppercase mb-3 fw-bold" style={{ letterSpacing: '2px', color: 'rgba(255,255,255,0.5)' }}>Core Tech Stack</p>
              <div className="d-flex justify-content-center flex-wrap gap-2">
                <TechPill text="Python" light={true} />
                <TechPill text="SQL" light={true} />
                <TechPill text="Tableau" light={true} />
                <TechPill text="Power BI" light={true} />
                <TechPill text="Pandas" light={true} />
                <TechPill text="Matplotlib" light={true} />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
