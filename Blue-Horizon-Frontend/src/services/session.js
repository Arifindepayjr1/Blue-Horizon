import axios from "axios";

const TOKEN_KEY = "bh_token";
const USER_KEY = "bh_user";

function isExpired(token) {
    try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(payload)).exp * 1000 <= Date.now();
    } catch {
        return true;
    }
}

export function saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
}

export function saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    delete axios.defaults.headers.common.Authorization;
}

// Returns the logged-in user from the last visit, or null
export function restoreSession() {
    try {
        const token = localStorage.getItem(TOKEN_KEY);
        const user = JSON.parse(localStorage.getItem(USER_KEY));
        if (token && user?.id && !isExpired(token)) {
            saveToken(token);
            return user;
        }
    } catch {
        // unreadable data is treated as logged out
    }
    clearSession();
    return null;
}
