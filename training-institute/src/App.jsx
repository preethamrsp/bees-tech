import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Scholarship from "./pages/Scholarship";


import Navbar from "./components/navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

    <Route
        path="/about"
        element={<About />}
      />

    <Route
        path="/scholarship"
        element={<Scholarship />}
      />

      </Routes>

  


      <Footer />
    </>
  );
}

export default App;