import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import About from './pages/About';
import KnowledgeHub from './pages/KnowledgeHub';
import Community from './pages/Community';
import Impact from './pages/Impact';

function Layout() {
  return (
    <div className="page-wrap">
      <Header />
      <main id="main" className="page-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/knowledge-hub" element={<KnowledgeHub />} />
          <Route path="/community" element={<Community />} />
          <Route path="/impact" element={<Impact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
