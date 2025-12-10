
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import Hireus from './pages/Hireus';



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
