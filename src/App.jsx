import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Header from './Header';
import Nav from './Nav';
import MainContent from './MainContent';
import Footer from './Footer';

function App() {

  return (
    <>
      <Router>
        <Header />
        <Nav />
        <MainContent>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </MainContent>
        <Footer />
      </Router>
    </>
  )
}
export default App
