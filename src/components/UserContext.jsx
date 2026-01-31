import { createContext, useState } from "react";

export const UserContext = createContext();



const UserProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(true);
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');

    const loginUser = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify({ "email": email, "password": pass, })
        })

        const data = await response.json();
        alert(data?.error || 'Authentication succesful!');
        localStorage.setItem('token', data.token);
    };

    

    const userLogout = () => {
        if (userToken === true) {
            setUserToken(false);
        }
    }

    return (
        <UserContext.Provider value={{ userToken, setUserToken, email, pass, setEmail, setPass, userLogout, loginUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;