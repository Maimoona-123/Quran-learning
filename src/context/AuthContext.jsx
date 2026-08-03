import { createContext, useContext, useEffect, useState } from 'react';

// Pure frontend, demo-grade auth. Accounts and sessions live entirely in the
// browser's localStorage — there is no server, so passwords are NOT hashed
// and nothing is verified beyond "does this email/password pair exist in
// this browser". This is fine for demoing the UI/UX (dashboard, bookmarks,
// protected routes) but should be replaced with a real backend (hashed
// passwords, sessions/JWT, email verification) before handling real users.

const AuthContext = createContext(null);
const USERS_KEY = 'nqa_users';
const SESSION_KEY = 'nqa_session';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (session) setUser(session);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  function signup({ name, email, password }) {
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = { id: crypto.randomUUID(), name, email, password, joined: new Date().toISOString() };
    writeUsers([...users, newUser]);
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email, joined: newUser.joined };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    setUser(publicUser);
    return publicUser;
  }

  function login({ email, password }) {
    const users = readUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error('Incorrect email or password.');
    const publicUser = { id: found.id, name: found.name, email: found.email, joined: found.joined };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    setUser(publicUser);
    return publicUser;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
