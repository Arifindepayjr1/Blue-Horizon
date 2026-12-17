import { createContext } from "react";
import {useState, useEffect} from "react";
import axios from "axios";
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

    // The API answers 401 when the session has expired
    useEffect(() => {
        const interceptor = axios.interceptors.response.use(undefined, (error) => {
            if(error.response?.status === 401) logout();
            return Promise.reject(error);
        });
        return () => axios.interceptors.response.eject(interceptor);
    }, []);

    let testUser = false;
    if(currentUser === null){
        testUser = false;
    }
    const user =  {
        id: currentUser?.id,
        name: currentUser?.name,
        username: currentUser?.username,
        email: currentUser?.email,
        bio: currentUser?.bio,
        profilePicture_url: currentUser?.profilePicture?.url || null,
        profilePicture_id: currentUser?.profilePicture?.id || null
    };

    if(currentUser){
        testUser = true;
    }

    return (
        <UserContext.Provider value={{testUser , user , setCurrentUser , logout}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContext;