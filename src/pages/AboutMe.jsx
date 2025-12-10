import React from 'react'
import './AboutMe.css';
import skill from './skill.jpg'
import Network from './Network.jpg';
import Database from './Database.jpg';
import NVQ from './NVQ.jpg';
import ananda from './ananda.jpg';
import KDU from './KDU.jpg';
import tech from './tech.jpg';
import Menubar from '../components/menubar';
import Footer from '../components/footer';


function AboutMe() {
  return (
    <div>
      <Menubar/>
    <div className='About'>
        <p className='About1'>About Me</p>
        <p className='About2'>I am an undergraduate Software Engineering student at General Sir John Kotelawala Defence University, passionate about creating modern, efficient, and user-friendly digital solutions. My expertise extends across full-stack web development, network design, and various other areas within the networking field such as network configuration, troubleshooting, and infrastructure planning.</p>
        <p className='About3'>I enjoy building scalable web applications, designing secure networks, and exploring innovative technologies that improve system performance. With a strong academic foundation and hands-on experience, I am committed to growing as a versatile engineer capable of contributing to both software and network-related projects.</p>
        
    </div>
    <br/>
    <div className='About'>
        <p className='About1'>Skills and certificate</p>

        
          <ul className='skill'>
            <li className='skilList'>Full Stack Web developing <br/><br/><img src={skill} alt='skill'className='skillpic'></img></li>
            <li className='skilList'>Network Configuration <br/><br/><img src={Network} alt='skill'className='skillpic'></img></li>
            <li className='skilList'>Database Design <br/><br/><img src={Database} alt='skill'className='skillpic'></img></li> 
            <li className='skilList'>NVQ-4 Computer Hardware <br/><br/><img src={NVQ} alt='skill'className='skillpic'></img></li> 
          </ul>
        
    </div>
    <br/>
    
    <div className='About'>
      <p className='About1'>Graduate Places</p>
        <ul className='places'>
            <li className='placesLearn'>Ananda Sastralaya-Mathugama <br/><br/><img src={ananda} alt='skill'className='placespic' ></img></li>
            <li className='placesLearn'>Undergraduate SE KDU Rathmalane <br/><br/><img src={KDU} alt='skill'className='placespic'></img></li>
            <li className='placesLearn'>Technical College-Kalutara <br/><br/><img src={tech} alt='skill'className='placespic'></img></li>
            

          </ul>
        
    </div>
    <Footer/>
    </div>
    
  )
}

export default AboutMe
