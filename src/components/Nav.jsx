import chilePeso from '../utils/formatoMoneda';
import '../assets/css/Nav.css'
import { useEffect, useState } from 'react';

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
                <button onClick={()=>setTitle('Home')}><i className="fa-solid fa-pizza-slice"></i>Home</button>
                { 
                TOKEN === false ? 
                <>
                <button><i className="fa-solid fa-lock"></i>Login</button>
                <button><i className="fa-regular fa-user"></i>Register</button>
                </> :
                <>
                <button><i className="fa-solid fa-user"></i>Profile</button>
                <button><i className="fa-solid fa-lock-open"></i>Logout</button>
                </>
                }
            </div>
            <div className='navBar-total'>
                <button><i className="fa-solid fa-cart-shopping"></i>Total: {chilePeso.format(TOTAL)}</button>
            </div>
        </nav>
        </>
    )
}

export default Nav;