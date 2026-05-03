import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import Courses from './Courses'
import CoursePlayer from './CoursePlayer'
import Footer from './Footer'
function App() {
  
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/courses' element={<Courses/>} />
          <Route path='/Course-player' element={<CoursePlayer/>}/>
        </Routes>
        <Footer/>
      </Router>
    </>
  )
}

export default App
