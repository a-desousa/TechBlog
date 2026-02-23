import './About.css'

function About() {
  return (
    <div className="about">
      <h1>About Me</h1>
      
      <section className="about-content">
        <div className="intro">
          <p>
            Hi! I'm Assia de Sousa, a software engineering student currently pursuing a Higher Diploma 
            in Software Engineering. I have a background in International Business and French, and I'm currently volunteering as a tutor at the Maynooth University Computer Science Centre. I'm passionate about building things, solving problems through code, and helping others to progress in their learning journey.
          </p>
        </div>

        <div className="section">
          <h2>What I'm Learning</h2>
          <ul>
            <li><strong>Front-End Development:</strong> React, JavaScript, HTML/CSS</li>
            <li><strong>Programming:</strong> Java, Object-Oriented Programming</li>
            <li><strong>Data Structures & Algorithms:</strong> Arrays, Linked Lists, Stacks, Queues</li>
            <li><strong>Tools & Practices:</strong> Git, GitHub, Clean Code Principles</li>
          </ul>
        </div>

        <div className="section">
          <h2>Current Goals</h2>
          <ul>
            <li>Build portfolio projects demonstrating my coding skills</li>
            <li>Write technical blog posts to document my learning</li>
          </ul>
        </div>

        <div className="section">
          <h2>Why This Blog?</h2>
          <p>
            The goal of this blog is to reinforce my learning, and create a resource for developers who are starting out or looking to improve their skills.
          </p>
        </div>

        <div className="section">
          <h2>Let's Connect</h2>
          <p>
            I'm always interested in connecting with other developers, students, and anyone 
            passionate about technology. Feel free to reach out!
          </p>
          <div className="contact-links">
            <a href="https://github.com/a-desousa" target="_blank" rel="noopener noreferrer" className="contact-link">
              GitHub
            </a>
            <a href="https://linkedin.com/in/assia-de-sousa" target="_blank" rel="noopener noreferrer" className="contact-link">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
