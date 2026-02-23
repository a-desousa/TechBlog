import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Hi, I'm Assia 👋</h1>
        <p className="subtitle">Software Engineering Student at Maynooth University</p>
        <p className="description">
          I'm currently pursuing a Higher Diploma in Software Engineering and exploring 
          web development, data structures, and object-oriented programming. In this blog, you can find articles on a variety of technologies.
        </p>
        <div className="cta-buttons">
          <Link to="/blog" className="btn btn-primary">Read My Blog</Link>
          <Link to="/about" className="btn btn-secondary">About Me</Link>
        </div>
      </section>

      <section className="recent-posts">
        <h2>Recent Articles</h2>
        <div className="posts-grid">

          {/* <Link to="/blog/usememo-and-usecallback" className="post-card">
            <div className="post-tags-home">
              <span className="tag">React</span>
              <span className="tag">Performance</span>
            </div>
            <h3>React Hooks Part 3: useMemo and useCallback</h3>
            <p className="post-date">February 2025</p>
            <p className="post-excerpt">
              Master performance optimization in React with useMemo and useCallback...
            </p>
          </Link>
          
          <Link to="/blog/usecontext-and-useref" className="post-card">
            <div className="post-tags-home">
              <span className="tag">React</span>
              <span className="tag">JavaScript</span>
            </div>
            <h3>React Hooks Part 2: useContext and useRef</h3>
            <p className="post-date">February 2025</p>
            <p className="post-excerpt">
              Dive into useContext for sharing state and useRef for DOM manipulation...
            </p>
          </Link> */}
          
          <Link to="/blog/usestate-and-useeffect" className="post-card">
            <div className="post-tags-home">
              <span className="tag">React</span>
              <span className="tag">JavaScript</span>
            </div>
            <h3>React Hooks Part 1: useState and useEffect</h3>
            <p className="post-date">February 2025</p>
            <p className="post-excerpt">
              Learn the two most essential React hooks with practical examples...
            </p>
          </Link>
         </div>
       </section>  

    </div>
  )
}

export default Home
