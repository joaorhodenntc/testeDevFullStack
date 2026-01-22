import React from 'react'
import Login from './pages/Login'
import Users from './pages/Users'

export default function App() {
  const path = window.location.pathname
  const token = localStorage.getItem('token')

  if (path === '/users' && !token) {
    // redireciona para a página de login se não autenticado
    window.location.href = '/'
    return null
  }

  if (path === '/users') return <Users />
  return <Login />
}
