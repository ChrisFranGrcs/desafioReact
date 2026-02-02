import { useContext, useState } from "react"
import Message from "../Message"
import '../../assets/css/Login.css'
import { UserContext } from "../UserContext";

function Login() {
    const [error,setError] = useState(0);
    const {pass, setPass, email, setEmail, loginUser} = useContext(UserContext);

    const handleSubmit = (e)=>{
        e.preventDefault();
        if (error===1) {
            loginUser();
        }
    };

    return (
        <>
        <div className="cont">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <label>Email <input type="email" placeholder="Escriba su email" onChange={(e)=>setEmail(e.target.value)}></input></label>
                <label>Contraseña <input type="password" className={error===3?'field--wrong':null} placeholder="Escriba su contraseña" onChange={(e)=>setPass(e.target.value)}></input></label>
                {error===3?<Message color="red" text="Contraseña debe tener más de 6 caracteres"/>:null}
            
            <button type="submit" onClick={()=> (email===''||pass==='')?setError(2):pass.length>=6?setError(1):setError(3)}>Login</button>
            </form>
            {error===1?<Message color="green" text="Login Correcto"/>:
            error===2?<Message color="red" text="Todos los campos necesarios"/>:null}
        </div>
        </>
    )
}

export default Login