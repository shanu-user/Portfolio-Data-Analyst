import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import SectionHeader from '../components/SectionHeader';
import TechPill from '../components/TechPill';

const projectData = [
  {
    title: 'Wind Turbine Failure Analysis',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Excel'],
    insight: 'Analyzed 3,600+ sensor records across 14 operational parameters, uncovering a 33.33% failure rate. Yaw angle was the critical misalignment signal — averaging 123° at failure vs 13° under normal operation.',
    icon: '🌀'
  },
  {
    title: 'Job Market Trend Analysis',
    tech: ['Python', 'SQL', 'Excel'],
    insight: 'Analyzed 5,000+ job postings: Data Scientist (~$4.5M) and Data Engineer (~$3.8M) drive 60–65% of salary spend. Remote roles lead demand with 183 openings at ~$109K average salary.',
    icon: '📊'
  },
  {
    title: 'UPI Payment Analytics',
    tech: ['Python', 'SQL', 'Tableau'],
    insight: 'Executive Overview dashboard analyzing UPI transaction trends and payment behavior.',
    icon: '💳',
    dashboard: true
  }
];

const Projects = ({ onOpenDashboard = () => {} }) => {
  return (
    <section id="portfolio" className="section-padding bg-light-section border-top">
      <Container>
        <div className="mb-5">
          <SectionHeader 
            subtitle="PORTFOLIO CASE STUDIES" 
            title="Featured Projects"
            description="Exploring complex datasets through the lens of performance and actionable signal. Each project represents a deep dive into strategic optimization and predictive modeling."
          />
        </div>

        <Row className="g-4 mb-5">
          {projectData.map((project, idx) => (
            <Col lg={3} md={6} key={idx}>
              <Card className="h-100 border-0 shadow-sm minimal-card">
                <div className="bg-card text-center py-5 rounded-top" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <span className="display-4 text-muted opacity-50">{project.icon}</span>
                </div>
                <Card.Body className="p-4 d-flex flex-column">
                  <h4 className="fw-bold mb-3">{project.title}</h4>
                  <div className="mb-4">
                    {project.tech.map(t => <TechPill key={t} text={t} />)}
                  </div>
                  
                  <div className="bg-card p-3 rounded mb-4 mt-auto border-start border-3" style={{ borderLeftColor: 'var(--color-accent) !important' }}>
                    <p className="small text-uppercase text-accent fw-bold mb-2" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>Key Insight</p>
                    <p className="small fst-italic text-muted mb-0">"{project.insight}"</p>
                  </div>
                  
                  {project.dashboard ? (
                    <button type="button" className="btn btn-link p-0 text-dark text-decoration-none fw-bold d-flex align-items-center" onClick={onOpenDashboard}>
                      <span className="text-accent">Open Interactive Dashboard</span>
                      <span className="ms-2 fs-5">→</span>
                    </button>
                  ) : (
                    <a href="#case-study" className="text-decoration-none fw-bold d-flex align-items-center text-dark">
                      <span className={idx % 2 === 0 ? "text-accent" : "text-dark"}>
                        {idx % 2 === 0 ? "View Case Study" : "GitHub Repo"}
                      </span>
                      <span className="ms-2 fs-5">→</span>
                    </a>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
      </Container>
    </section>
  );
};

export default Projects;
