import React from 'react';
import logo from './logo.png';
import './menubar.css'; // Assuming you want to use existing styles
import Button from './button';
import {Link} from 'react-router-dom';

export default function Menubar() {
  return (
    <nav className="menubar">
        <div className="menubar-left">
        <img src={logo} alt="Logo" className="menubar-logo" />
        <a className="menubar-name">K.GIMHAN</a>
        
      </div>
      <div className="menubar-right">
        
        <Link to="/" className="menubar-link">HOME</Link>
        <Link to="/about" className="menubar-link">ABOUT ME</Link>
        <Link to="/hireus" className="menubar-button"><Button /></Link>
      </div>
      
    </nav>
  );
}
