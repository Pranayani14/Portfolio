import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { FaGithubSquare, FaFacebookSquare, FaInstagramSquare, FaWhatsappSquare, FaEnvelope, FaLinkedin } from 'react-icons/fa'
import './App.css'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h2 className="brand"><Link to="/">Pranayani</Link></h2>
        <nav className="nav">
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/projects" className="nav-link">Projects</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="copyright">© <Link to="/" className="brand">Pranayani</Link></span>
        <ul className="socials">
          <li><a href="https://github.com/Pranayani14" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithubSquare /></a></li>
          <li><a href="https://www.facebook.com/profile.php?id=100088973307299" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookSquare /></a></li>
          <li><a href="https://instagram.com/pranayani_14?igshid=MzNlNGNkZWQ4Mg==" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagramSquare /></a></li>
          <li><a href="https://wa.me/qr/J53MRYCMVS3LC1" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsappSquare /></a></li>
          <li><a href="mailto:pranayani.ece22@iitbhu.ac.in" aria-label="Email"><FaEnvelope /></a></li>
          <li><a href="https://www.linkedin.com/in/pranayani-kaushal-99246626a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></li>
        </ul>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <main className="container hero">
      <h1>Hey, Welcome to My Portfolio!</h1>
      <h3>I'm <span className="highlight">PRANAYANI</span></h3>
      <p>Nice to meet you!</p>
      <div className="hero-grid">
        <img src="/portrait.png" alt="Portrait of Pranayani" className="portrait" />
        <div className="intro">
          <p>I'm a student at IIT BHU.</p>
          <p>I'm excited to share my work and experiences through this portfolio.</p>
          <p>
            This portfolio is my way of showing what I've done and what I'm capable of.
            It's a reflection of my passion, skills, and eagerness to make a difference.
            Let's connect and explore how we can collaborate.
          </p>
        </div>
      </div>
    </main>
  )
}

function About() {
  return (
    <main className="container content">
      <h1>About</h1>
      <div className="stack">
        <p>Hello, I'm Pranayani, an undergraduate student studying at IIT BHU. I embarked on this exciting journey in 2022, with a vision to gain knowledge, broaden my horizons, and contribute to the world of ENGINEERING.</p>
        <p>Prior to joining IIT BHU, I completed my secondary and senior secondary education under the CBSE board. These formative years shaped my academic foundation, nurtured my curiosity, and instilled in me a passion for continuous learning.</p>
        <p>Being a part of IIT BHU, I have the privilege to engage with brilliant minds, innovative research, and challenging coursework. The enriching academic environment and diverse community inspire me to explore new frontiers and strive for excellence.</p>
        <p>Alongside my academic pursuits, I actively participate in extracurricular activities, clubs, and student organizations. These experiences have helped me develop leadership skills, foster meaningful connections, and cultivate a well-rounded personality.</p>
        <p>I believe in the power of education to transform lives and make a positive impact. My aspirations extend beyond the classroom, and I am eager to utilize my knowledge and skills to contribute to society, address real-world challenges, and create a better future.</p>
        <p>I am grateful for the opportunities IIT BHU provides and look forward to the incredible journey ahead, embracing every challenge, and embracing the spirit of lifelong learning.</p>
        <p>To know more <Link to="/contact">Contact Me</Link></p>
      </div>
    </main>
  )
}

function Projects() {
  return (
    <main className="container content">
      <h1>Projects</h1>
      <p className="muted">Exciting projects coming soon! Stay tuned for updates.</p>
    </main>
  )
}

function Contact() {
  return (
    <main className="container content">
      <h1 className="quote">"Your feedback and inquiries are important to me. Let's connect and make great things happen!"</h1>
      <div className="card contact-card">
        <ul className="contact-list">
          <li>📞 7380392542</li>
          <li>💬 <a href="https://wa.me/qr/J53MRYCMVS3LC1" target="_blank" rel="noreferrer">WhatsApp: Pranayani'22</a></li>
          <li>📸 <a href="https://instagram.com/pranayani_14?igshid=MzNlNGNkZWQ4Mg==" target="_blank" rel="noreferrer">@pranayani_14</a></li>
          <li>📘 <a href="https://www.facebook.com/profile.php?id=100088973307299" target="_blank" rel="noreferrer">Pranayani Kaushal</a></li>
          <li>✈️ <a href="https://t.me/Pranayani_14" target="_blank" rel="noreferrer">Telegram: @Pranayani_14</a></li>
          <li>✉️ <a href="mailto:pranayani.ece22@iitbhu.ac.in">pranayani.ece22@iitbhu.ac.in</a></li>
          <li>🔗 <a href="https://www.linkedin.com/in/pranayani-kaushal-99246626a" target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}
