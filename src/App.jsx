import { useContext } from 'react'
import Nav from './components/Nav.jsx'
import Home from './components/pages/Home.jsx'
import Login from './components/pages/Login.jsx'
import Register from './components/pages/Register.jsx'
import Cart from './components/pages/Cart.jsx'
import Footer from './components/Footer.jsx'
import Pizza from './components/pages/Pizza.jsx'
import Profile from './components/pages/Profile.jsx'
import NotFound from './components/pages/NotFound.jsx'
import { Route, Routes, Navigate } from 'react-router-dom'
import CartProvider from './components/CartContext.jsx'
import './index.css'
import PizzaProvider from './components/PizzaContext.jsx'
import UserProvider from './components/UserContext.jsx'
import { UserContext } from './components/UserContext.jsx'

function App() {

  const {userToken} = useContext(UserContext);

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
                element={userToken ? <Navigate to='/'/> : <Login />}
              />
              <Route
                path='/Register'
                element={userToken ? <Navigate to='/'/> : <Register />}
              />
              <Route
                path='/Profile'
                element= {userToken ? <Profile /> : <Navigate to='/Login'/>}
              />
              <Route
                path='/Cart'
                element={<Cart />}
              />
              <Route
                path='/pizza/:pizzaId'
                element={<Pizza />}
              />
              <Route
                path='/404'
                element={<NotFound />}
              />

            </Routes>
          </CartProvider>
        
      </PizzaProvider>
      <Footer />
    </>
  )
}

export default App
