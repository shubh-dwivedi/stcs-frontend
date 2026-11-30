import { useCallback, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import Products from "./components/sections/Products";
import WhyUs from "./components/sections/WhyUs";
import Contact from "./components/sections/Contact";
import Toast from "./components/common/Toast";

export default function App() {
  const [toast, setToast] = useState({ message: "", type: "success", visible: false });
  const notify = useCallback((message, type = "success") => {
    setToast({ message, type, visible: true });
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(
      () => setToast(current => ({ ...current, visible: false })), 4500
    );
  }, []);

  return <>
    <Navbar />
    <main>
      <Hero />
      <Stats />
      <Products />
      <WhyUs />
      <Contact notify={notify} />
    </main>
    <Footer />
    <Toast {...toast} />
  </>;
}