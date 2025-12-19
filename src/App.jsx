import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Topbar from "./components/Topbar";
import Contact from "./pages/Contact";
import Sepl from "./pages/Sepl";
import Ses from "./pages/Ses";
import SuscomAgro from "./pages/SuscomAgro";
import Sit from "./pages/Sit";
import SuscomInfra from "./pages/SuscomInfra";
import HeroSusmechEntpri from "./pages/SusmechEntpri/HeroSusmechEntpri";
import SusmechEnrpri from "./pages/SusmechEnrpri";
import HeroSuscomAcademy from "./pages/SuscomAcademy/HeroSuscomAcademy";
import HeroSuscomFoundation from "./pages/SuscomFoundation/HeroSuscomFoundation";
import SuscomFoundation from "./pages/SuscomFoundation";
import Sits from "./pages/Sits";
import SuscomAcademy from "./pages/SuscomAcademy";

import "./index.css";
import "./App.css";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";


function App() {
  return (
    <>
    <Topbar/>
      <Header />
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Sepl" element={<Sepl />} />
        <Route path="/Ses" element={<Ses />} />
        <Route path="/SuscomAgro" element={<SuscomAgro />} />
        <Route path="/Sit" element={<Sit />} />
        <Route path="/SuscomInfra" element={<SuscomInfra />} />
        <Route path="/SusmechEntpri" element={<SusmechEnrpri/>} />
        <Route path="/SuscomAcademy" element={<SuscomAcademy/>} />
        <Route path="/Sits" element={<Sits/>} />
        <Route path="/SuscomFoundation" element={<SuscomFoundation/>} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
