import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CreateCombo from './pages/CreateCombo';
import Offers from './pages/Offers';
import Combos from './pages/Combos';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/criar-combo" element={<CreateCombo />} />
          <Route path="/ofertas" element={<Offers />} />
          <Route path="/combos" element={<Combos />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;