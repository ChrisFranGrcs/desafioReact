import { useState } from "react"
import '../assets/css/Login.css'

function Login() {
    const [email,setEmail] = useState('');
    const [pass,setPass] = useState('');
    return (
        <>
        <div className="cont">
            <h1>Login</h1>
            <form>
                <label>Email <input type="text" placeholder="Escriba su email" onChange={(e)=>setEmail(e.target.value)}></input></label>
                <label>Contraseña <input type="text" placeholder="Escriba su contraseña" onChange={(e)=>setPass(e.target.value)}></input></label>
            </form>
            <button onClick={()=> (email===''||pass==='')?alert('Todos los campos necesarios'):pass.length>=6?alert('Login Correcto'):alert('+char')}>Login</button>
        </div>
        </>
    )
}

export default Login