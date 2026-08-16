import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-light-section py-5 border-top">
      <Container>
        <Row className="mb-4">
          <Col md={6}>
            <h5 className="fw-bold mb-3">Sachin Nandanwar</h5>
            <p className="text-muted small w-75">
              Data Analyst — turning raw data into clear, actionable insights.
            </p>
          </Col>
          <Col md={6} className="d-flex justify-content-md-end align-items-start mt-4 mt-md-0">
            <div className="d-flex gap-4">
              <a href="#home" className="text-decoration-none text-dark fw-semibold small">Home</a>
              <a href="#portfolio" className="text-decoration-none text-dark fw-semibold small">Projects</a>
              <a href="#about" className="text-decoration-none text-dark fw-semibold small">Skills</a>
              <a href="#resume" className="text-decoration-none text-dark fw-semibold small">Resume</a>
            </div>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0 small text-muted">
              © {year} Sachin Nandanwar. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="d-flex justify-content-md-end gap-4 mt-3 mt-md-0">
            <a href="https://www.linkedin.com/in/sachinnandanwar" target="_blank" rel="noreferrer" className="text-decoration-none text-muted small">LinkedIn</a>
            <a href="https://www.github.com/shanu-user" target="_blank" rel="noreferrer" className="text-decoration-none text-muted small">GitHub</a>
            <Button variant="outline-dark" size="sm" className="ms-3 rounded-pill border-0" onClick={() => window.scrollTo(0, 0)}>
              Back to Top ↑
            </Button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;