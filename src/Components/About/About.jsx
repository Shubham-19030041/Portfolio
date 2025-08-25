import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import pro from '../../assets/pro.jpg'


const About = () => {
  return (
    <div className='about' id="about">
     <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
        </div> 
        <div className="about-section">
            <div className="about-left">
                <img src={pro} style={{width:"300px",height:"300px"}} />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>My name is Shubham Tiwari, currently pursuing B.Tech from Graphic Era Hill University, Bhimtal. I’m passionate about frontend development and always curious to learn new things. I like building creative and user-friendly websites that leave a good impression. I try to keep improving by working on different ideas and learning from real-world projects.</p>
                    <p>I have worked on interesting projects like a JIT Compiler for small languages and a Virtual OS Manager using AI. These helped me understand both core concepts and practical skills. I enjoy coding and solving problems, whether it's designing a website or building logic for a system. I believe hands-on work is the best way to grow.</p>

                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /> </div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}} /> </div>
                   <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /> </div>
                    <div className="about-skill"><p>UI/UX</p><hr style={{width:"50%"}} /> </div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <p>EARNED AWS CLOUD CERTIFICATE</p>
            </div> 
            <hr />
             <div className="about-achievement">
                <p>PROJECTS COMPLETED ON WEB,COMPILER AND ML</p>
            </div>   
        </div>
    </div>
  )
}

export default About
