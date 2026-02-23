import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Blog.css'

const blogPosts = [
  // {
  //   slug: 'usememo-and-usecallback',
  //   title: 'React Hooks Part 3: useMemo and useCallback',
  //   date: 'February 2025',
  //   excerpt: 'Master performance optimization in React with useMemo and useCallback. Learn when to use these hooks and common pitfalls to avoid.',
  //   tags: ['React', 'JavaScript', 'Web Development', 'Performance']
  // },
  // // {
  // //   slug: 'usecontext-and-useref',
  // //   title: 'React Hooks Part 2: useContext and useRef',
  // //   date: 'February 2025',
  // //   excerpt: 'Dive into useContext for sharing state across components and useRef for DOM manipulation. Learn when and how to use each hook effectively.',
  // //   tags: ['React', 'JavaScript', 'Web Development']
  // // },
  {
    slug: 'usestate-and-useeffect',
    title: 'React Hooks Part 1: useState and useEffect',
    date: 'February 2025',
    excerpt: 'Learn the two most essential React hooks - useState for managing component state and useEffect for handling side effects. Complete with practical examples and common patterns.',
    tags: ['React', 'JavaScript', 'Web Development']
  }
]

// Get all unique tags
const allTags = [...new Set(blogPosts.flatMap(post => post.tags))]

function Blog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('All')

  // Filter posts by search term and selected tag
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  return (
    <div className="blog">
      <header className="blog-header">
        <h1>Blog</h1>
        <p>Articles about what I have learnt</p>
      </header>

      <div className="blog-filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="tag-filters">
          <button 
            className={selectedTag === 'All' ? 'tag-filter active' : 'tag-filter'}
            onClick={() => setSelectedTag('All')}
          >
            All
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              className={selectedTag === tag ? 'tag-filter active' : 'tag-filter'}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="no-results">No articles found. Try a different search term or tag.</p>
      ) : (
        <div className="posts-list">
          {filteredPosts.map(post => (
            <Link to={`/blog/${post.slug}`} key={post.slug} className="post-item">
              <div className="post-meta">
                <span className="post-date">{post.date}</span>
                <span className="post-read-time">{post.readTime}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="post-tags">
                {post.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <span className="read-more">Read more →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Blog
