import { useState } from 'react';
import './index.css';
import profilepic from './assets/profilepic.png'; // Import the image

function App() {
  // 1. We set up the state (memory) here, which uses 'useState'
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // 2. We handle the form submission here
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault(); 
    alert(`Thank you! Your message from ${email} is ready to be sent to the backend!`);
    setEmail(''); 
    setMessage('');
  };

  // 3. We render the actual website below
  return (
    <>
      <div className="hero">
        
        {/* Navigation Bar */}
        <nav>
          <img src={`${import.meta.env.BASE_URL}img/logo.png`} className="logo" alt="Logo" />
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#" className="btn">Resume</a>
        </nav>

        {/* --- START OF THE NEW WRAPPER --- */}
        <div className="hero-section">
          
          {/* Left Side: Your Text */}
          <div className="content">
            <span className="title">Freelance Full Stack Developer</span>
            <h1>Hello, I'm <span>Malsha</span></h1>
            <p>I am a freelance full-stack developer who combines deep programming foundations with the MERN stack, TypeScript, and AI integrations to engineer custom, scalable software for modern brands.</p>
            <a href="#" className="btn">Download CV</a>
          </div>

          {/* Right Side: Your Image */}
          <div className="app-container">
            <img src={profilepic} alt="Profile" className="framed-profile" />
          </div>

        </div>
        {/* --- END OF THE NEW WRAPPER --- */}

      </div>
      {/* ⚠️ THE EXTRA </> WAS REMOVED FROM HERE ⚠️ */}

      <section id="about" className="about">
        <div className="section-title">
          <h2>About <span>Me</span></h2>
        </div>
        <div className="about-content">
          <p>With a passion for building robust web applications, I bring years of experience working with front-end and back-end technologies. My workflow involves translating complex requirements into simple, beautiful, and intuitive interfaces. I specialize in the MERN stack and love solving complex problems with clean, scalable code.</p>
        </div>
      </section>
      
      <section id="services" className="services">
        <div className="section-title">
          <h2>My <span>Services</span></h2>
        </div>
        <div className="services-grid">
          <div className="services-card">
            <h3>Web Development</h3>
            <p>Building responsive and scalable web applications using React, Node.js, and MongoDB.</p>
          </div>
          <div className="services-card">
            <h3>UI/UX Design</h3>
            <p>Creating beautiful, user-centric designs that provide seamless experiences across all devices.</p>
          </div>
          <div className="services-card">
            <h3>AI Integration</h3>
            <p>Connecting your systems with modern AI APIs to automate tasks and improve user experience.</p>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio">
        <div className="section-title">
          <h2>My <span>Work</span></h2>
        </div>
        <div className="portfolio-grid">
          <div className="portfolio-item">
            <h3>E-Commerce Platform</h3>
            <p>Full-stack MERN application</p>
          </div>
          <div className="portfolio-item">
            <h3>AI Dashboard</h3>
            <p>React & TypeScript</p>
          </div>
          <div className="portfolio-item">
            <h3>Corporate Website</h3>
            <p>Modern UI/UX</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-title">
          <h2>Contact <span>Me</span></h2>
        </div>
        <p>Let's work together to build something great. Reach out to discuss your next project!</p>
        
        <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
          <input 
            type="email" 
            placeholder="Your Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
          />

          <textarea 
            placeholder="Your Message" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
          />

          <button type="submit" className="btn">Send Message</button>
        </form>
      </section>

      <footer>
        <p>&copy; 2026 Malsha Jayadewa Personal Portfolio. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;