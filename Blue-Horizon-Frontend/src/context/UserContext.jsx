import { createContext } from "react";
import {useState, useEffect} from "react";
import { restoreSession, saveUser, clearSession } from "../services/session.js";
const UserContext = createContext();

export function UserProvider({children}){
    const [currentUser , setCurrentUser] = useState(restoreSession);

    useEffect(() => {
        if(currentUser) saveUser(currentUser);
    }, [currentUser]);

    function logout(){
        clearSession();
        setCurrentUser(null);
    }

    const testUser = Boolean(currentUser);
    const user =  {
        id: currentUser?.id,
        name: currentUser?.name,
        username: currentUser?.username,
        email: currentUser?.email,
        bio: currentUser?.bio,
        profilePicture_url: currentUser?.profilePicture?.url || null,
        profilePicture_id: currentUser?.profilePicture?.id || null
    };

    return (
        <UserContext.Provider value={{testUser , user , setCurrentUser , logout}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContext;