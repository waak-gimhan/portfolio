import React, { useState } from "react";
import "./Services.css";
import "remixicon/fonts/remixicon.css";
import Button2 from "../components/button2";

function ServicesSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="services-toggle" onClick={() => setOpen(!open)}>
        <Button2/>
      </div>
      {open &&<div className="overlay" onClick={() => setOpen(false)} ></div>
        
      }
      <div className={`services-sidebar ${open ? "active" : ""}`}>
        {open && (
          <span className="close-icon" onClick={() => setOpen(false)}>
            <i className="ri-close-line"></i>
          </span>
        )}
        <h2 className="side-title">My Services</h2>

        <ul className="service-list">
          <li><i className="ri-code-box-fill"></i> Software Engineering Solutions</li>
          <li><i className="ri-window-fill"></i> Web Development (Frontend / Backend)</li>
          <li><i className="ri-database-2-fill"></i> Database Designing</li>
          <li><i className="ri-settings-5-fill"></i> Network Configuration</li>
          <li><i className="ri-wifi-fill"></i> IP Configuration</li>
          <li><i className="ri-router-fill"></i> Network Designing & Planning</li>
          <li><i className="ri-computer-fill"></i> IT Support & Troubleshooting</li>
        </ul>
      </div>
    </div>
  );
}

export default ServicesSidebar;
