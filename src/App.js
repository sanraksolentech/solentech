import { BrowserRouter, Routes, Route } from "react-router-dom"; import Navbar from './components/Navbar';
import TrainHire45Days from './pages/TrainHire45Days';
import SolarTechnicianTraining from './pages/SolarTechnicianTraining';
import OMServices from './pages/OMServices';
import InstallationServices from './pages/InstallationServices';
import ManpowerSupply from './pages/ManpowerSupply';
import Footer from './components/Footer'; import Home from './pages/Home'; import About from './pages/About'; import Courses from './pages/Courses'; import Practical from './pages/Practical'; import Placements from './pages/Placements'; import Contact from './pages/Contact'; export default function App() { return ( <div className="app"> <Navbar /> <main className="main-container"> <Routes> <Route path="/" element={<Home />} /> <Route path="/about" element={<About />} />  <Route path="/train-hire/45days" element={<TrainHire45Days />} />
        <Route path="/train-hire/technician" element={<SolarTechnicianTraining />} />
        <Route path="/solar-installation/om" element={<OMServices />} />
        <Route path="/solar-installation/installation" element={<InstallationServices />} />
        <Route path="/manpower" element={<ManpowerSupply />} /><Route path="/courses" element={<Courses />} /> <Route path="/practical" element={<Practical />} /> <Route path="/placements" element={<Placements />} /> <Route path="/contact" element={<Contact />} /> </Routes> </main> <Footer /> </div> ); }