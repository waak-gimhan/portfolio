import logo from './components/logo.png';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Button from './components/button';
import { Component } from 'react';
import Button2 from './components/button2';
import Menubar from './components/menubar';
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import Hireus from './pages/Hireus';
import Footer from './components/footer';


function App() {
  return (
    <Router>
    <div className="App">
     
<Routes>
    <Route path="/"element={<Home/>}/>
    <Route path="/about" element={<AboutMe/>}/>
    <Route path="/hireus" element={<Hireus/>}/>
</Routes>

    
      
    </div>
    </Router>
  
  
  );
}

export default App;
