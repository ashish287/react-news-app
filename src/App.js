//import logo from './logo.svg';
import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App = ()=> {
  const pageSize = 15;

  const [progress, setProgress] = useState(0)
  
    return (
      <div>
        <Router>
          <Navbar/>
          <LoadingBar
            height={4}
            color="#f11946"
            progress={progress}
          />
          <Routes>

            <Route path="/" element={<News setProgress={setProgress} key="general" pageSize={pageSize} country="us" category="general"/>} />
            <Route path="/business" element={<News setProgress={setProgress} key="business" pageSize={pageSize} country="us" category="business"/>} />
            <Route path="/entertainment" element={<News setProgress={setProgress} key="entertainment" pageSize={pageSize} country="us" category="entertainment"/>} />
            <Route path="/general" element={<News setProgress={setProgress} key="general" pageSize={pageSize} country="us" category="general"/>} />
            <Route path="/health" element={<News setProgress={setProgress} key="health" pageSize={pageSize} country="us" category="health"/>} />
            <Route path="/science" element={<News setProgress={setProgress} key="science" pageSize={pageSize} country="us" category="science"/>} />
            <Route path="/sports" element={<News setProgress={setProgress} key="sports" pageSize={pageSize} country="us" category="sports"/>} />
            <Route path="/technology" element={<News setProgress={setProgress} key="technology" pageSize={pageSize} country="us" category="technology"/>} />


            {/* <Route exact path="/"><News pageSize={6} country="us" category="Sports"/></Route>
            <Route exact path="/business"><News pageSize={6} country="us" category="business"/></Route>
            <Route exact path="/entertainment"><News pageSize={6} country="us" category="entertainment"/></Route>
            <Route exact path="/general"><News pageSize={6} country="us" category="general"/></Route>
            <Route exact path="/health"><News pageSize={6} country="us" category="health"/></Route>
            <Route exact path="/science"><News pageSize={6} country="us" category="science"/></Route>
            <Route exact path="/sports"><News pageSize={6} country="us" category="sports"/></Route>
            <Route exact path="/technology"><News pageSize={6} country="us" category="technology"/></Route> */}
            
            
          </Routes>
          
        </Router>
        
      </div>
    )
  
}

export default App;



