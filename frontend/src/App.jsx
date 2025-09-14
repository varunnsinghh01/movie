import React, { useContext } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import MovieList from './pages/MovieList'
import MovieDetail from './pages/MovieDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Watchlist from './pages/Watchlist'
import { AuthContext } from './contexts/AuthContext'


function Nav() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const handleLogout = () => {
    logout()
    navigate('/')
  }


  return (
    <nav className="bg-white shadow p-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">MovieZone</Link>
        <div className="flex items-center gap-4">
          <Link to="/movies" className="hover:underline">Movies</Link>
          {user ? (
            <>
              <Link to={`/profile/${user.id}`} className="hover:underline">Hi, {user.username}</Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="bg-blue-600 text-white px-3 py-1 rounded">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}


export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <div className="max-w-6xl mx-auto py-6 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/watchlist/:id" element={<Watchlist />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}