import React from 'react'
import "./Footer.css"
function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-container'>
        {/* Brand Column */}
        <div className='footer-col'>
          <h2 className='footer-logo'>DIGITALedu</h2>
          <p className='footer-desc'>
            Upgrade your skills with industry-focused courses, expert mentorship,
            and dedicated placement preparation.
          </p>
        </div>

        {/* Quick Links */}
        <div className='footer-col'>
          <h4>Quick Links</h4>
          <ul>
            <li><a href='#home'>Home</a></li>
            <li><a href='#courses'>Courses</a></li>
            <li><a href='#placements'>Placements</a></li>
            <li><a href='#mentors'>Our Mentors</a></li>
          </ul>
        </div>

        {/* Popular Courses */}
        <div className='footer-col'>
          <h4>Top Courses</h4>
          <ul>
            <li><a href='#courses'>Full Stack Development</a></li>
            <li><a href='#courses'>Data Science & AI</a></li>
            <li><a href='#courses'>Java Developer</a></li>
            <li><a href='#courses'>DSA & Algorithms</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className='footer-col'>
          <h4>Contact Us</h4>
          <p>Email: support@digitaledu.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Lucknow, India</p>
        </div>
      </div>

      <div className='footer-bottom'>
        <p>© {new Date().getFullYear()} DIGITALedu. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer