import { Link, Routes, Route } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";
import Homepage from "./Homepage";

export default function Navbar() {
  return (
    <>
    <div className="navbar">
      <Link to="/homepage">Homepage</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/login">Login</Link>
      </div>

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Homepage" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}