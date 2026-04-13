import Navbar from "./components/Navbar.jsx"
import Dashboard from "./components/Dashboard.jsx"
import Footer from './components/Footer.jsx'
import { ClassNames } from "@emotion/react"
import CryptoDetails from './pages/CryptoDetails.jsx'
import { Routes, Route } from "react-router-dom"
import Contact from "./pages/Contact.jsx"


function App() {
 

  return (
      <div className="bg-black min-h-screen text-white">
        <Navbar/>
    
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/crypto/:id" element={<CryptoDetails/>}/>

        </Routes>
        <Footer/>
        
      </div>
    
    )
}

export default App
