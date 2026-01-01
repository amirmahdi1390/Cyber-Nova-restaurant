import React from 'react'
import CyberLines from '../../shared/components/effects/CyberLines.jsx';
import cyberLinesList from './../../../utils/effects/cyberLinesList.js';
function HeroSection() {
  return (
    <section className="hero">
                   <div className="hero-content">
                       <h2>NEON FLAVORS IN A DIGITAL REALM</h2>
                       <p>Experience culinary innovation where cutting-edge technology meets extraordinary taste. Our chefs create dishes that transcend reality in an atmosphere that defies convention.</p>
                       <a href="#menu" className="cta-button">Explore the Menu <i className="fas fa-chevron-right"></i></a>
                   </div>
   <CyberLines cyberLinesList={cyberLinesList}></CyberLines>

               </section>
  )
}

export default HeroSection