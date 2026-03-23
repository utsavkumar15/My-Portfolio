import './App.css'
import About from './components/About/About'
import Certificates from './components/Certificates/Certificates'
import Contact from './components/Contact/Contact'
import Education from './components/Education/Education'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'

function App() {

  return (
    <>
      <Loader/>
      <Navbar/>
      <About/>
      <Education/>
      <Skills/>
      <Projects/>
      <Certificates/>
      <Contact/>
    </>
  )
}

export default App
