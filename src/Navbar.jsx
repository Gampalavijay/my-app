import { Link, Routes, Route } from "react-router-dom";
import Home from "./Homepage";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";

export default function Navbar() {
  return (
    <>
      <Link to="/home">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/Login">Login</Link>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </>
  )
}