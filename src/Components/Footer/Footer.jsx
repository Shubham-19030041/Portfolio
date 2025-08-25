import React from 'react'
import './Footer.css'
import logos from '../../assets/logos.png'
import user_icon from '../../assets/user_icon.svg'



const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="footer-top-left">
            <img src={logos} alt=""  style={{width:"80px",height:"80px"}} />
            <p>Building responsive and user-friendly web interfaces with clean code and creativity. </p>
        </div>
        <div className="footer-top-right">
            <div className="footer-email-input">
                <img src={user_icon} alt=""   />
                <input type="email" placeholder='Enter your email' />
            </div>
        </div>
      
      </div>
        <hr />
        <div className="footer-bottom">
            <p className="footer-bottom-left">Crafting clean and responsive web experiences. © Shubham Tiwari</p>
            <div className="footer-bottom-right">
                <p>Privacy Policy</p>
                <p>Terms & Conditions</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer
