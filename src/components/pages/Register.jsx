import { useState } from "react"
import Message from "../Message"
import '../../assets/css/Login.css'

function Register() {
    const [error,setError] = useState(0);
    const [email,setEmail] = useState('');
    const [pass1,setPass1] = useState('');
    const [pass2,setPass2] = useState('');
    
    return (
        <>
        <div className="cont">
            <h1>Registro</h1>
            <form>
                <label>Email<input type="text" onChange={(e)=>setEmail(e.target.value)}></input></label>
                <label>Contraseña<input type="text" className={error===3||error===4?'field--wrong':null} onChange={(e)=>setPass1(e.target.value)}></input></label>
                {error===3?<Message color="red" text="Contraseña debe tener más de 6 caracteres"/>:null}
                <label>Confirme Contraseña<input type="text" className={error===4?'field--wrong':null} onChange={(e)=>setPass2(e.target.value)}></input></label>
                {error===4?<Message color="red" text="Contraseña debe coincidir"/>:null}
            </form>
            <button onClick={()=>(email===''||pass1===''||pass2==='')?setError(2):
                pass1.length<6?setError(3):
                pass2 != pass1?setError(4):
                setError(1)}>Enviar</button>
            
            {error===1?<Message color="green" text="Login Correcto"/>:
            error===2?<Message color="red" text="Todos los campos necesarios"/>:null}
        </div>
        </>
    )
}

export default Register