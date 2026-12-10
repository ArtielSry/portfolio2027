import { BrowserRouter, Route, Routes } from "react-router-dom";
import Splash from "./components/Splash.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import useLenis from "./hooks/useLenis.js";
import useParallax from "./hooks/useParallax.js";

function AppContent() {
  useLenis();
  useParallax();

  return (
    <>
      <Splash />
      <main className="main-art">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/works/:slug" element={<ProjectPage />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}