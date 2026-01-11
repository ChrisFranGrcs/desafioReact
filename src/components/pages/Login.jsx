import { useState } from "react"
import Message from "../Message"
import '../../assets/css/Login.css'

function Login() {
    const [error,setError] = useState(0);
    const [email,setEmail] = useState('');
    const [pass,setPass] = useState('');
    return (
        <>
        <div className="cont">
            <h1>Login</h1>
            <form>
                <label>Email <input type="text" placeholder="Escriba su email" onChange={(e)=>setEmail(e.target.value)}></input></label>
                <label>Contraseña <input type="text" className={error===3?'field--wrong':null} placeholder="Escriba su contraseña" onChange={(e)=>setPass(e.target.value)}></input></label>
                {error===3?<Message color="red" text="Contraseña debe tener más de 6 caracteres"/>:null}
            </form>
            <button onClick={()=> (email===''||pass==='')?setError(2):pass.length>=6?setError(1):setError(3)}>Login</button>
            {error===1?<Message color="green" text="Login Correcto"/>:
            error===2?<Message color="red" text="Todos los campos necesarios"/>:null}
        </div>
        </>
    )
}

export default Login