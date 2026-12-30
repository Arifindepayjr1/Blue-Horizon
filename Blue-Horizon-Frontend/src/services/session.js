// Remembers the logged-in user in this browser, so a refresh does not log them out.
// Only the public profile is stored, never the password.
const USER_KEY = "bh_user";

export function saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
    localStorage.removeItem(USER_KEY);
}

export function restoreSession() {
    try {
        const user = JSON.parse(localStorage.getItem(USER_KEY));
        return user?.id ? user : null;
    } catch {
        return null; // unreadable data is treated as logged out
    }
}
