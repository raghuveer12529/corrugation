import React, { lazy, Suspense, useEffect, useState } from "react";
import "./App.css";
// Shared section styles, loaded once in a fixed order (per-page imports made the
// production build fail with a CSS "conflicting order" error).
import "./components/home/home.css";
import "./components/sections.css";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import { useSmoothScroll, scrollToTarget, ScrollTrigger } from "./motion";

const Home = lazy(() => import("./components/pages/Home"));
const AboutUs = lazy(() => import("./components/pages/AboutUs"));
const Machinery = lazy(() => import("./components/pages/Customers"));
const Products = lazy(() => import("./components/pages/Products"));
const ContactUs = lazy(() => import("./components/ContactUs"));

function Shell() {
  const location = useLocation();
  const [loaded, setLoaded] = useState(() => sessionStorage.getItem("smp-loaded") === "1");
  const [firstRoute] = useState(location.pathname);
  useSmoothScroll();

  useEffect(() => {
    scrollToTarget(0, { immediate: true });
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(t);
  }, [location.pathname]);

  const done = () => {
    sessionStorage.setItem("smp-loaded", "1");
    setLoaded(true);
  };

  return (
    <>
      {!loaded && <Preloader onDone={done} />}
      <div className="grain" aria-hidden="true" />
      <Cursor />
      {location.pathname !== firstRoute && <div className="route-curtain" key={location.pathname} aria-hidden="true" />}
      <Navbar ready={loaded} />
      <main>
        <Suspense fallback={<div className="loading" />}>
          <div className="page" key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home ready={loaded} />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/machinery" element={<Machinery />} />
              <Route path="/customers" element={<Navigate to="/machinery" replace />} />
              <Route path="/products" element={<Products />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Shell />
      </Router>
    </ErrorBoundary>
  );
}
