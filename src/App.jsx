import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Katalog from "./pages/Katalog";
import DetailFilm from "./pages/DetailFilm";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Route 1 - Statis: Halaman Beranda */}
        <Route path="/" element={<Home />} />

        {/* Route 2 - Statis: Katalog semua film + state management */}
        <Route path="/katalog" element={<Katalog />} />

        {/* Route 3 - DINAMIS: Detail film berdasarkan ID */}
        <Route path="/katalog/:id" element={<DetailFilm />} />

        {/* Route 4 - Statis: About */}
        <Route path="/about" element={<About />} />

        {/* Route 5 - Statis: Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Route 6 - Statis: 404 Not Found (explicit) */}
        <Route path="/tidak-ditemukan" element={<NotFound />} />

        {/* Wildcard: redirect semua path tidak dikenal ke NotFound */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
