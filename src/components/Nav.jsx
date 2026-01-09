import chilePeso from '../utils/formatoMoneda';
import '../assets/css/Nav.css'
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Nav() {
    const TOTAL = 25000;
    const TOKEN = false;
    const [title,setTitle] = useState('desafio-react');

    useEffect(()=>{document.title = title},[title]);

    return(
        <>
        <nav className="navBar dark">
            <div className='navBar-main'>
                <h1 className='lgTxt'>Pizzería Mamma Mia</h1>
                <Link to="/"><button onClick={()=>setTitle('Home')}><i className="fa-solid fa-pizza-slice"></i>Home</button></Link>
                { 
                TOKEN === false ? 
                <>
                <Link to="/Login"><button><i className="fa-solid fa-lock"></i>Login</button></Link>
                <Link to="/Register"><button><i className="fa-regular fa-user"></i>Register</button></Link>
                </> :
                <>
                <button><i className="fa-solid fa-user"></i>Profile</button>
                <button><i className="fa-solid fa-lock-open"></i>Logout</button>
                </>
                }
            </div>
            <div className='navBar-total'>
                <Link to="/Cart"><button><i className="fa-solid fa-cart-shopping"></i>Total: {chilePeso.format(TOTAL)}</button></Link>
            </div>
        </nav>
        </>
    )
}

export default Nav;