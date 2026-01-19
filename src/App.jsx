import Nav from './components/Nav.jsx'
import Home from './components/pages/Home.jsx'
import Login from './components/pages/Login.jsx'
import Register from './components/pages/Register.jsx'
import Cart from './components/pages/Cart.jsx'
import Footer from './components/Footer.jsx'
import Pizza from './components/pages/Pizza.jsx'
import Profile from './components/pages/Profile.jsx'
import NotFound from './components/pages/NotFound.jsx'
import { Route, Routes } from 'react-router-dom'
import CartProvider from './components/CartContext.jsx'
import './index.css'
import PizzaProvider from './components/PizzaContext.jsx'

function App() {

  return (
    <>
      <PizzaProvider>
        <CartProvider>
          <Nav />
          <Routes>
            <Route
              path='/'
              element={<Home />}
            />
            <Route
              path='/Login'
              element={<Login />}
            />
            <Route
              path='/Register'
              element={<Register />}
            />
            <Route
              path='/Profile'
              element={<Profile />}
            />
            <Route
              path='/Cart'
              element={<Cart />}
            />
            <Route
              path='/pizza/p001'
              element={<Pizza />}
            />
            <Route
              path='/404'
              element={<NotFound />}
            />

          </Routes>
          {/*<Pizza/>*/}
        </CartProvider>
      </PizzaProvider>
      <Footer />
    </>
  )
}

export default App
