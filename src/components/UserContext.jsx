import { createContext, useState } from "react";

export const UserContext = createContext();



const UserProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(true);

    const userLogout = ()=> {
    if(userToken===true) {
        setUserToken(false);
    }
}

    return (
        <UserContext.Provider value={{ userToken, setUserToken, userLogout}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;