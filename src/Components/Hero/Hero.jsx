import React from 'react'
import './Hero.css'
import pro from '../../assets/pro.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import Resume from '../../assets/Shubham Resume.pdf'



const Hero = () => {
  return (
    <div className='hero' id="home">
      <img src={pro} style={{width:"250px",height:"200px"}} />
 <h1><span>I am Shubham Tiwari,</span>frontend-developer exploring new oppurtunities</h1>
 <p>My name is Shubham Tiwari.I am passionate about web development and mainly focus on frontend development.I am always eager to learn new things and improve my skills.</p>
<div className="hero-action">
    <div className="hero-connect"><AnchorLink className='anchor-link' offset={50}  href='#contact'>Connect with me</AnchorLink></div>
    <div className="hero-resume"><a href={Resume} className='resume-link'>Resume</a></div>
</div>
    </div>
  )
}

export default Hero
