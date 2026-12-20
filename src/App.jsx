
import { useState } from "react";

import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";

import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          UI<span>Kit.</span>
        </div>

        <div className="nav-links">
          <a href="#buttons">Buttons</a>
          <a href="#cards">Cards</a>
          <a href="#modals">Modals</a>
        </div>

        <span className="version">v1.0.0</span>
      </nav>

      {/* Hero */}
      <header className="hero">
        <span className="hero-tag">
          REACT COMPONENT LIBRARY
        </span>

        <h1>
          Build Beautiful UI
          <br />
          <span>Faster & Smarter.</span>
        </h1>

        <p>
          A collection of reusable React components
          designed for modern web applications.
        </p>

        <Button
          variant="primary"
          size="large"
          onClick={() =>
            document.getElementById("buttons").scrollIntoView({
              behavior: "smooth"
            })
          }
        >
          Explore Components →
        </Button>
      </header>

      {/* Buttons */}
      <section className="section" id="buttons">
        <div className="section-heading">
          <span>01 / COMPONENT</span>
          <h2>Button Components</h2>
          <p>Multiple styles and sizes for every interaction.</p>
        </div>

        <div className="showcase">
          <div className="showcase-card">
            <h3>Button Variants</h3>

            <div className="button-group">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </div>

          <div className="showcase-card">
            <h3>Button Sizes</h3>

            <div className="button-group">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
            </div>
          </div>

          <div className="showcase-card">
            <h3>Button States</h3>

            <div className="button-group">
              <Button>Active</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="section" id="cards">
        <div className="section-heading">
          <span>02 / COMPONENT</span>
          <h2>Card Components</h2>
          <p>Flexible cards for displaying information.</p>
        </div>

        <div className="card-grid">
          <Card
            title="Web Development"
            description="Create modern and responsive websites using HTML, CSS and JavaScript."
            footer={
              <Button variant="primary">
                Learn More
              </Button>
            }
          >
            <span className="card-label">FRONTEND</span>
          </Card>

          <Card
            title="React Development"
            description="Build powerful user interfaces with reusable React components."
            footer={
              <Button variant="outline">
                Explore
              </Button>
            }
          >
            <span className="card-label">JAVASCRIPT</span>
          </Card>

          <Card
            title="UI/UX Design"
            description="Design beautiful and user-friendly digital experiences."
            footer={
              <Button variant="secondary">
                Discover
              </Button>
            }
          >
            <span className="card-label">DESIGN</span>
          </Card>
        </div>
      </section>

      {/* Modal */}
      <section className="section" id="modals">
        <div className="section-heading">
          <span>03 / COMPONENT</span>
          <h2>Modal Component</h2>
          <p>Interactive popup with reusable content.</p>
        </div>

        <div className="modal-demo">
          <div>
            <h3>Ready to test the Modal?</h3>
            <p>Click below to open the interactive popup.</p>
          </div>

          <Button
            size="large"
            onClick={() => setIsModalOpen(true)}
          >
            Open Modal
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>UI<span>Kit.</span></h2>
        <p>Built with React. Designed for developers.</p>
        <small>© 2026 UI Kit Component Library</small>
      </footer>

      {/* Modal Popup */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Welcome to UI Kit!"
      >
        <p>
          This is a reusable React Modal component.
          You can use it in any React application.
        </p>

        <p>
          It supports close button, outside click
          and Escape key functionality.
        </p>
      </Modal>

    </div>
  );
}

export default App;
