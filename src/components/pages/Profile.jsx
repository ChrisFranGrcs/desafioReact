import { useContext, useEffect } from 'react'
import '../../assets/css/Profile.css'
import { UserContext } from '../UserContext'
function Profile() {
    const {userToken, user, getUserProfile, userLogout} = useContext(UserContext);

    useEffect(() => {
        getUserProfile(userToken);
    },[]);

    return (
        <div className='cont-Profile'>
            <h1 className='username'>Julio Mena</h1>
            <div className="cont-user">
                <div className='profile-image'>
                    <img className="userImage" src="/user-2517433_640.png"></img>
                    <button>Cambiar imagen de perfil</button>
                </div>
                <h3>Email: {user.email}</h3>
                <button onClick={userLogout}>Cerrar sesión</button>
            </div>
        </div>
    )
}

export default Profile