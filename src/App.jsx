import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProjects from "./components/FeaturedProjects";
import About from "./components/About";

import Certificates from "./pages/Certificates";
import Footer from "./components/Footer";

import AllProjects from "./pages/AllProjects";

function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <FeaturedProjects />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route 
          path="/projects" 
          element={
            <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
              <Navbar />
              <AllProjects />
              <Footer />
            </div>
          } 
        />

        <Route 
          path="/certificates" 
          element={
            <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
              <Navbar />
              <Certificates />
              <Footer />
            </div>
          } 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;