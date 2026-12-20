import React from 'react';
import "./Navbar.css";

function Navbar() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
    <div className='navbar'>
      <h1>DIGITALedu</h1>

      <div className='navlinks-container'>
        <ul>
          <li onClick={() => scrollToSection("home")}>Home</li>
          <li onClick={() => scrollToSection("courses")}>Courses</li>
          <li onClick={() => scrollToSection("placements")}>Placements</li>
          <li onClick={() => scrollToSection("mentors")}>Our Mentors</li>
        </ul>
      </div>
      <i class="fa-solid fa-bars"></i>

      <button>Register for Free</button>


         <div className='navlinks-vertical'>
        <i class="fa-duotone fa-solid fa-circle-xmark"></i>
        <ul>
          <li onClick={() => scrollToSection("home")}>Home</li>
          <li onClick={() => scrollToSection("courses")}>Courses</li>
          <li onClick={() => scrollToSection("placements")}>Placements</li>
          <li onClick={() => scrollToSection("mentors")}>Our Mentors</li>
        </ul>
    </div>
    </div>


    </>
  );
}

export default Navbar;
