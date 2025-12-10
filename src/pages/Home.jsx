import React from 'react'
import Button2 from '../components/button2'
import './Home.css';
import '../App.css';
import propic from './propic.jpg'
import Menubar from '../components/menubar';
import Footer from '../components/footer';
import 'remixicon/fonts/remixicon.css'
import ServicesSidebar from './Services';


function Home() {
  return (
   
    < div className='home-page'>
      <Menubar/>

      <div className='home-wrapper'>
        <div className='home-left'>
          <p className='welcome'>Welcome</p>
          <p className='Name'>I'm Kavindu Gimhan</p>
          <p className='Name2'>I.T. Helper</p>
      
          <div className='Name3'>
            <p> Available</p> 
            <ServicesSidebar/>
            <div className="social-icons">
          <a href="https://github.com/waak-gimhan" target='_blank' ><i class="ri-github-fill"></i></a>
          <a href="mailto:waakavindugimhan@gmail.com" target='_blank' ><i class="ri-google-fill"></i></a>
          <a href="https://x.com/WAA_Kavindu" target='_blank' ><i class="ri-twitter-x-line"></i></a>
          <a href="https://linkedin.com/in/W.A.A.K.Gimhan" target='_blank' ><i class="ri-linkedin-box-fill"></i></a>
        </div>
          </div>
          
        </div>

        <div className='home-right'>
           <img src={propic} alt='profile' className='profile-pic'/>
        </div>
        
      </div>
      
      <Footer/>
    
  
    </div>
  )
}

export default Home
