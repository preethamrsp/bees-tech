import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Scholarship from "./pages/Scholarship";
import Gallery from "./pages/Gallery";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar";
function App() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
 <ScrollToTop />
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
        <Route path="/scholarship" element={<Scholarship />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;