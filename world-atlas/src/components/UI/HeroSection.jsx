import React from 'react'
import {FaLongArrowAltRight} from "react-icons/fa";

const HeroSection=()=> {
  return (
       <main className="hero-section main">
      <div className="container grid grid-two-cols">
          <div className="hero-content">
            <h1 className="heading-xl">
              Explore the World, One Country at a Time
            </h1>
            <p className="paragraph">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia illo odit asperiores repellat voluptatem quae sequi facilis suscipit dicta iure!</p>
            <button className="btn btn-darken btn-inline bg-white-box">start Exploring 
            <FaLongArrowAltRight/>
            </button>
          </div>
          <div className="hero-image">
            <img src="/images/world.png" alt="world beauty" className="banner-image"/>
          </div>
      </div>
     </main>
  )
}

export default HeroSection
