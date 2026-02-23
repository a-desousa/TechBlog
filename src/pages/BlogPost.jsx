import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import './BlogPost.css'

const posts = {
  'usestate-and-useeffect': {
    title: 'React Hooks Part 1: useState and useEffect',
    date: '21 February 2025',
    tags: ['React', 'JavaScript', 'Web Development'],
    content: `
## What is a Hook?

Hooks let you use different React features from your components without writing a class.

In this series, I'll cover the most important React hooks you need to know. We'll start with the two you'll use most often: useState and useEffect.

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

**Important:** Every time you call setState, React re-renders your component with the new value. This is how your UI stays in sync with your data.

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

When updating objects, always spread the old state (\`...user\`) to keep the other properties intact.

## 2. useEffect

This hook lets you perform side effects in your components - actions that happen 'on the side' like fetching data from an API, setting up timers, or updating the page title. It runs after your component renders.

The basic syntax is:

    useEffect(() => {
      // Your side effect code here
    }, [dependencies]);

The first parameter is a function that contains your side effect code. The second parameter is an array of dependencies that tells React when to run the effect.

### Example: Fetching Data

Here's a common pattern - fetching user data when a component loads:

    function UserProfile({ userId }) {
      const [user, setUser] = useState(null);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        setLoading(true);
        
        fetch(\`https://api.example.com/users/\${userId}\`)
          .then(response => response.json())
          .then(data => {
            setUser(data);
            setLoading(false);
          });
      }, [userId]);

      if (loading) return <div>Loading...</div>;
      return <div>Hello, {user?.name}!</div>;
    }

Let's understand the dependency array \`[userId]\`:

- **\`[userId]\`** - Effect runs when component mounts AND whenever userId changes
- **\`[]\`** - Effect runs only once when component mounts (empty array = no dependencies)
- **No array** - Effect runs after every render (usually not what you want!)

### Example: Updating Document Title

    function PageTitle({ title }) {
      useEffect(() => {
        document.title = title;
      }, [title]);

      return <h1>{title}</h1>;
    }

This updates the browser tab title whenever the \`title\` prop changes.

### Cleanup Functions

Sometimes your effects need to "clean up" after themselves. For example, if you set up a timer or subscribe to events, you need to clear them when the component unmounts.

    function Timer() {
      const [seconds, setSeconds] = useState(0);

      useEffect(() => {
        const interval = setInterval(() => {
          setSeconds(s => s + 1);
        }, 1000);

        // Cleanup function
        return () => {
          clearInterval(interval);
        };
      }, []);

      return <div>Seconds: {seconds}</div>;
    }

The function returned from useEffect runs when:
- The component unmounts
- Before the effect runs again (if dependencies change)

This prevents memory leaks and bugs.

### Common useEffect Use Cases

1. **Fetching data** when component mounts or props change
2. **Setting up subscriptions** (websockets, event listeners)
3. **Updating the DOM** directly (like focusing an input)
4. **Syncing with external systems** (localStorage, analytics)
5. **Setting timers** or intervals

### Common Mistakes to Avoid

**Missing dependencies:**

    // ❌ Wrong - userId should be in dependencies
    useEffect(() => {
      fetchUser(userId);
    }, []);

    // ✅ Correct
    useEffect(() => {
      fetchUser(userId);
    }, [userId]);

**Infinite loops:**

    // ❌ Wrong - this runs on every render, causing infinite loop
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      setCount(count + 1); // This triggers re-render, which runs effect again!
    });

## Putting Them Together

Here's a practical example using both hooks:

    function SearchableUserList() {
      const [users, setUsers] = useState([]);
      const [searchTerm, setSearchTerm] = useState('');
      const [loading, setLoading] = useState(true);

      // Fetch users when component mounts
      useEffect(() => {
        fetch('https://api.example.com/users')
          .then(res => res.json())
          .then(data => {
            setUsers(data);
            setLoading(false);
          });
      }, []);

      // Filter users based on search term
      const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

      if (loading) return <div>Loading...</div>;

      return (
        <>
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search users..."
          />
          <ul>
            {filteredUsers.map(user => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        </>
      );
    }

## Getting Started

The best way to learn is by building! Try creating:
- A todo list with useState
- A fetch request to a public API with useEffect
- A form with multiple input fields

You can practice at [codesandbox.io](https://codesandbox.io).

**Next up:** In Part 2, we'll cover useContext and useRef - two hooks that help you manage shared state and DOM manipulation.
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
