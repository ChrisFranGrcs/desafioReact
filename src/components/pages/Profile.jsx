import '../../assets/css/Profile.css'
function Profile() {

    return (
        <div className='cont-Profile'>
            <h1 className='username'>Julio Mena</h1>
            <div className="cont-user">
                <div className='profile-image'>
                    <img className="userImage" src="/user-2517433_640.png"></img>
                    <button>Cambiar imagen de perfil</button>
                </div>
                <h3>Email: Jul10@blabla.com</h3>
                <button>Cerrar sesión</button>
            </div>
        </div>
    )
}

export default Profile