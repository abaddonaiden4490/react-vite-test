import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Blog from './pages/Blog';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif', background: '#f7f7fa' }}>
        <header style={{
          width: '100%',
          background: '#4b3f72',
          color: '#fff',
          padding: '1.5em 0',
          textAlign: 'center',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 10
        }}>
          <h1 style={{ margin: 0, fontWeight: 700, letterSpacing: '2px' }}>Josh's Blog Space</h1>
          <nav style={{ marginTop: '1em' }}>
            <Link to="/" style={{ color: '#fff', margin: '0 1em', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <Link to="/blog" style={{ color: '#fff', margin: '0 1em', textDecoration: 'none', fontWeight: 500 }}>Blog</Link>
          </nav>
        </header>
        <main style={{
          flex: 1,
          marginTop: '110px',
          marginBottom: '70px',
          maxWidth: '700px',
          width: '100%',
          alignSelf: 'center',
          background: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 8px #ddd',
          padding: '2em'
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
        <footer style={{
          width: '100%',
          textAlign: 'center',
          padding: '1.5em 0',
          color: '#888',
          fontSize: '0.9em',
          background: 'transparent',
          position: 'fixed',
          bottom: 0,
          left: 0
        }}>
          &copy; {new Date().getFullYear()} Josh's Blog Space
        </footer>
      </div>
    </Router>
  );
}

export default App;