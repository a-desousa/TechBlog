import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import './BlogPost.css'

const posts = {
  'usestate': {
    title: 'React Hooks Part 1: useState',
    date: '21 February 2025',
    tags: ['React', 'JavaScript', 'Web Development'],
    content: `
## What is a Hook?

Hooks let you use different React features from your components without writing a class.

In this series, I'll be writing about the most important React hooks you need to know, starting off with useState.

## 1. useState

This hook lets a component 'remember' information like user input. For example, if you want to create a counter that increments when you click a button, you can use useState to keep track of the current count and update it when the button is clicked.

The basic syntax for it is:

    const [state, setState] = useState(initialValue);

Here, **state** is the current value, **setState** is a function to update it, and **initialValue** is the starting value.

### A Simple Counter Example

Let's build a counter that increments when you click a button:

    function Counter() {
      const [count, setCount] = useState(0);

      function handleClick() {
        setCount(count + 1);
      }

      return (
        <>
          <p>Count: {count}</p>
          <button onClick={handleClick}>Increment</button>
        </>
      );
    }

Let's break this down:

1. We initialize the state with \`useState(0)\`, so count starts at 0
2. The \`handleClick\` function calls \`setCount(count + 1)\`, which takes the current value and adds 1
3. When the button is clicked, it triggers \`handleClick\`, which updates the state
4. React re-renders the component with the new count value



### Common useState Patterns

**Multiple state variables:**

    function Form() {
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');
      const [age, setAge] = useState(0);
      
      // Use each state independently
    }

**State with objects:**

    function UserProfile() {
      const [user, setUser] = useState({
        name: '',
        email: '',
        age: 0
      });

      function updateName(newName) {
        setUser({ ...user, name: newName });
      }
    }

When updating objects, always spread the old state (\`...user\`) to copy the old properties, and only change the property you want. In this case, only 'name' will be changed.




## Getting Started

The best way to learn is by building! Try creating:
- A todo list with useState
- A counter that increments


Try practicing on [codesandbox.io](https://codesandbox.io).


`
  }
}

function BlogPost() {
  const { slug } = useParams()
  const post = posts[slug]

  if (!post) {
    return (
      <div className="blog-post">
        <h1>Post not found</h1>
        <Link to="/blog">← Back to blog</Link>
      </div>
    )
  }

  return (
    <article className="blog-post">
      <Link to="/blog" className="back-link">← Back to blog</Link>
      
      <header className="post-header">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span className="post-date">{post.date}</span>
          <span className="separator">•</span>
          <span className="post-read-time">{post.readTime}</span>
        </div>
        {post.tags && (
          <div className="post-tags">
            {post.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </header>

      <div className="post-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <footer className="post-footer">
        <Link to="/blog" className="back-link-bottom">← Back to all posts</Link>
      </footer>
    </article>
  )
}

export default BlogPost
