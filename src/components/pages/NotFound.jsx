import { Link } from "react-router-dom"

function NotFound() {
return (
    <div className="cont">
        <i className="fa-solid fa-tower-broadcast lgTxt"></i>
        <h1 className="lgTxt">404</h1>
        <p className="mdTxt">Lo sentimos, no se pudo encontrar la página.</p>
        <Link to="/"><button>Volver</button></Link>
    </div>
)
}

export default NotFound