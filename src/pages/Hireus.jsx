import React, { useRef } from 'react';
import './Hireus.css';
import './AboutMe.css';
import Submit from '../components/submit';
import emailjs from "@emailjs/browser";
import Menubar from '../components/menubar';
import Footer from '../components/footer';

const Hireus = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm("service_xbwwlwr", "template_kva2bmc", form.current, "0PpwLRWj75HnY3Aq5")
    emailjs.sendForm("service_xbwwlwr", "template_w9cm48k", form.current, "0PpwLRWj75HnY3Aq5")
    .then(
      () => {
        alert("Thank you! Your message has been sent successfully. I will review your request and contact you shortly via your email.");
        form.current.reset();
      },
      (error) => {
        alert("Oops! Your message could not be sent. Please try again later or check your internet connection.", error.text);
      }
    );
  };

  return (
    <div >
    <Menubar/>
    <div className='form'>
      <form ref={form} onSubmit={sendEmail}>
        <table className="hireus-table">
          <tbody>
            <tr>
              <th colSpan={2}><p className='hire'>Hire us now</p></th>
            </tr>
            <tr>
              <td><label className='text' htmlFor="name">Enter your Name:</label></td>
              <td><input type="text" id="name" name='user_name' className="name" required /></td>
            </tr>
            <tr>
              <td><label className='text' htmlFor="email">Enter your Email Address:</label></td>
              <td><input type="email" id="email" name='user_email' className="email" required /></td>
            </tr>
            <tr>
              <td><label className='text' htmlFor="message">Enter your Message:</label></td>
              <td><textarea id="message" name='subject' className="message" rows={6} placeholder='Type your message here...' required /></td>
            </tr>
            <tr>
              <td colSpan={2} style={{ textAlign: 'center' }}>
                <button type="submit" className='submit'>Submit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
      </div>
      <Footer/>
    </div>
  );
};

export default Hireus;
