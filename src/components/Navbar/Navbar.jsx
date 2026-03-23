import React, { useEffect, useState } from 'react'
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {

    const [menuOpen,setMenuOpen] = useState(false);
    const [scrolled,setScrolled] = useState(false);


    useEffect(() => {
        const handleScroll = () =>{
            if(window.scrollY > 50){
                setScrolled(true);
            }else{
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


  return (
    <nav className={`navbar ${scrolled ? "navbar-scroll" : ""}`}>
      <div className="logo">
        Utsav<span className='dot'>.</span>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#about">About</a></li>
        {/* <li><a href="#resume">Resume</a></li> */}
        {/* <li><a href="#education">Education</a></li> */}
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes/> : <FaBars/>}
      </div>
    </nav>
  )
}

export default Navbar
