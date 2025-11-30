import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Home from './components/Home.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav />
    <Home />
    <Footer />
    </>
  )
}

export default App
