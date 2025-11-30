import '../assets/css/Nav.css'
function Nav() {
    const TOTAL = 25000;
    const TOKEN = false;
    let chilePeso = new Intl.NumberFormat(
    "es-CL",
    {style: "currency",
    currency: "CLP"}
    );
    return(
        <>
        <nav className="navBar dark">
            <div className='navBar-main'>
                <h1 className='lgTxt'>Pizzería Mamma Mia</h1>
                <button><i class="fa-solid fa-pizza-slice"></i>Home</button>
                { 
                TOKEN === false ? 
                <>
                <button><i class="fa-solid fa-lock"></i>Login</button>
                <button><i class="fa-regular fa-user"></i>Register</button>
                </> :
                <>
                <button><i class="fa-solid fa-user"></i>Profile</button>
                <button><i class="fa-solid fa-lock-open"></i>Logout</button>
                </>
                }
            </div>
            <div className='navBar-total'>
                <button><i class="fa-solid fa-cart-shopping"></i>Total: {chilePeso.format(TOTAL)}</button>
            </div>
        </nav>
        </>
    )
}

export default Nav;