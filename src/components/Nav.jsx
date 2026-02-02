import chilePeso from '../utils/formatoMoneda';
import '../assets/css/Nav.css'
import { Link, NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from './CartContext';
import { UserContext } from './UserContext';

function Nav() {
    const {total} = useContext(CartContext);
    const {userToken, userLogout} = useContext(UserContext);
    const setActiveClass = ({isActive}) => isActive ? "current" : undefined;

    return(
        <>
        <nav className="navBar dark">
            <div className='navBar-main'>
                <h1 className='lgTxt'>Pizzería Mamma Mia</h1>
                <NavLink className={setActiveClass} to="/"><button><i className="fa-solid fa-pizza-slice"></i>Home</button></NavLink>
                { 
                userToken === undefined ? 
                <>
                <Link to="/Login"><button><i className="fa-solid fa-lock"></i>Login</button></Link>
                <Link to="/Register"><button><i className="fa-regular fa-user"></i>Register</button></Link>
                </> :
                <>
                <Link to="/Profile"><button><i className="fa-solid fa-user"></i>Profile</button></Link>
                <button onClick={userLogout}><i className="fa-solid fa-lock-open"></i>Logout</button>
                </>
                }
            </div>
            <div className='navBar-total'>
                <Link to="/Cart"><button><i className="fa-solid fa-cart-shopping"></i>Total: {chilePeso.format(total)}</button></Link>
            </div>
        </nav>
        </>
    )
}

export default Nav;