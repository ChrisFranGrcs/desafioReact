import { createContext, useState } from "react";

export const UserContext = createContext();



const UserProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(undefined);
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [user, setUser] = useState('');

    const loginUser = async () => {

        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify({ "email": email, "password": pass, })
        })

        const data = await response.json();
        alert(data?.error || 'Bienvenido/a!');
        if (data.token) {
            localStorage.setItem('token', data.token);
            setUserToken(localStorage.getItem("token"));
        }
    };

    const registerUser = async () => {

        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify({ "email": email, "password": pass, })
        })

        const data = await response.json();
        alert(data?.error || 'Usuario creado');
        if (data.token) {
            localStorage.setItem('token', data.token);
            setUserToken(localStorage.getItem("token"));
        }
    };

    const getUserProfile = (token) => {
        if (token) {
            fetch("http://localhost:5000/api/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then((response) => response.json())
                .then((data) => setUser(data));
        }
    }



    const userLogout = () => {
        if (userToken != undefined) {
            setUserToken(undefined);
            setUser('');
            localStorage.removeItem('token');
        }
    }

    return (
        <UserContext.Provider value={{
            userToken, setUserToken, email, pass,
            setEmail, setPass, userLogout, loginUser, registerUser, user, getUserProfile
        }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;