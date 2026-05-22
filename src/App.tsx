import { Suspense, lazy, useCallback } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Spinner from './components/Spinner';


const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));

function App() {
  const prefetchHome = useCallback(() => {
    void import('./pages/Home');
  }, []);

  const prefetchAbout = useCallback(() => {
    void import('./pages/About');
  }, []);

  return (
    <>
      <header>
        <nav className="app-nav">
          <Link to="/" onMouseEnter={prefetchHome} onFocus={prefetchHome}>
            Home
          </Link>
          <span style={{ margin: '0 8px' }}>|</span>
          <Link to="/about" onMouseEnter={prefetchAbout} onFocus={prefetchAbout}>
            About
          </Link>
        </nav>
      </header>

      <main>
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

export default App;
