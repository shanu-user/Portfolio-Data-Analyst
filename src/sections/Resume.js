import React from 'react';
import { Container, Button } from 'react-bootstrap';

const RESUME_URL = `${process.env.PUBLIC_URL}/resume.pdf`;

const Resume = () => {
  return (
    <section id="resume" className="section-padding bg-light-section border-top">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold mb-3">Professional <span className="text-accent">Trajectory</span></h2>
          <p className="lead text-muted w-md-75 mx-auto mb-4">
            Bridging the gap between raw datasets and executive decisions with technical rigor and aesthetic clarity.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button variant="primary-custom" href={RESUME_URL} target="_blank" rel="noreferrer" className="px-4 py-2">
              <span className="me-2">👁</span> View Resume
            </Button>
            <Button variant="outline-custom" href={RESUME_URL} download className="px-4 py-2">
              <span className="me-2">📥</span> Download Resume
            </Button>
          </div>
        </div>

        <div className="bg-white p-3 p-md-4 rounded-4 shadow-sm mx-auto mb-5 border" style={{ maxWidth: '900px' }}>
          <iframe
            src={RESUME_URL}
            title="Sachin Nandanwar — Data Analyst Resume"
            className="w-100 rounded"
            style={{ height: '1100px', border: '1px solid var(--color-accent)' }}
          />
        </div>
      </Container>
    </section>
  );
};

export default Resume;
