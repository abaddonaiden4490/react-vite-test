import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-100 to-blue-100 font-sans">
        {/* Header */}
        <header className="w-full bg-purple-700 text-white py-6 shadow-md fixed top-0 left-0 z-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h1 className="text-3xl font-bold tracking-wide mb-1">Josh's Blog Space</h1>
            <nav className="mt-2">
              <Link
                to="/"
                className="mx-2 px-3 py-1 rounded hover:bg-purple-600 transition font-medium"
              >
                Home
              </Link>
              <Link
                to="/blog"
                className="mx-2 px-3 py-1 rounded hover:bg-purple-600 transition font-medium"
              >
                Blog
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex justify-center items-start pt-28 pb-16">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full text-center py-5 text-gray-500 text-sm bg-transparent fixed bottom-0 left-0">
          &copy; {new Date().getFullYear()} Josh's Blog Space
        </footer>
      </div>
    </Router>
  );
}

export default App;
