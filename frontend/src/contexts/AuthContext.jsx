import React, { createContext, useState } from 'react'
import API from '../api/api'


export const AuthContext = createContext()


export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const s = localStorage.getItem('user')
        return s ? JSON.parse(s) : null
    })


    const [token, setToken] = useState(() => localStorage.getItem('token') || null)


    const saveSession = (token, user) => {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        setToken(token)
        setUser(user)
    }


    const clearSession = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken(null)
        setUser(null)
    }


    const login = async ({ email, password }) => {
        const res = await API.post('/auth/login', { email, password })
        saveSession(res.data.token, res.data.user)
        return res.data
    }


    const register = async ({ username, email, password }) => {
        const res = await API.post('/auth/register', { username, email, password })
        saveSession(res.data.token, res.data.user)
        return res.data
    }


    const logout = () => clearSession()


    return (
        <AuthContext.Provider value={{ user, token, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}