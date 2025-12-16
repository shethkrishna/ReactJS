import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import News from './components/News'
import {BrowserRouter as Router,Routes, Route } from 'react-router-dom';
import LoadingBar from "react-top-loading-bar";

function App() {
  const [progress, setProgress] = useState(0);
//  setProgress({progress: progress})
  return (
    <>
    <Router>
    <Navbar />
    <LoadingBar
        color="#f11946"
        progress={progress}
        
      />
    <Routes>
    <Route exact path="/" element={<News setProgress={setProgress} key="general" pageSize={6} country="us" category="General" />} />
    <Route exact path="/business" element={<News setProgress={setProgress} key="business" pageSize={6}  country="us" category="Business" />} />
    <Route exact path="/entertainment" element={<News setProgress={setProgress} key="entertainment" pageSize={6} country="us" category="Entertainment" />} />
    <Route exact path="/health" element={<News setProgress={setProgress} key="health" pageSize={6} country="us" category="Health" />} />
    <Route exact path="/science" element={<News setProgress={setProgress} key="science" pageSize={6} country="us" category="Science" />} />
    <Route exact path="/sports" element={<News setProgress={setProgress} key="sports" pageSize={6} country="us" category="Sports" />} />
    <Route exact path="/technology" element={<News setProgress={setProgress} key="technology" pageSize={6} country="us" category="Technology" />} />
    </Routes>
    
    </Router>
  </>
  )
}

export default App
