import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const Navigation = ({ onNavigate = null }) => {
  const handleClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <Navbar expand="lg" className="navbar-dark-custom py-3" sticky="top">
      <Container>
        <Navbar.Brand href="#home" onClick={(e) => handleClick(e, '#home')} className="fw-bold fs-4 d-flex align-items-center">
           Sachin Nandanwar
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link href="#about" className="px-3" onClick={(e) => handleClick(e, '#about')}>Portfolio</Nav.Link>
            <Nav.Link href="#portfolio" className="px-3" onClick={(e) => handleClick(e, '#portfolio')}>Insights</Nav.Link>
            <Nav.Link href="#resume" className="px-3" onClick={(e) => handleClick(e, '#resume')}>Resume</Nav.Link>
            <Nav.Link href="#contact" className="px-3" onClick={(e) => handleClick(e, '#contact')}>Contact</Nav.Link>
          </Nav>
          <Button variant="primary-custom" href="#contact" onClick={(e) => handleClick(e, '#contact')}>Get in Touch</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
