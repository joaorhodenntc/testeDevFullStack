import React, { useState } from 'react'
import Input from '../components/Input'

export default function Login() {
  const [form, setForm] = useState({ cpf: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('http://127.0.0.1:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cpf: form.cpf, password: form.password }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Erro ao autenticar')
      }

      const data = await res.json()
      // salvar token e role no localStorage
      localStorage.setItem('token', data.token)
      if (data.user && data.user.role) localStorage.setItem('role', String(data.user.role))
      // redirecionar para a página de usuários
      window.location.href = '/users'
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="flex items-center justify-center bg-gray-900 w-full max-w-sm pt-8 pb-6 rounded-t-xl">
          <img src="assets/senac-learning.png" width={200} alt="Logo" />
      </div>
      <div className="w-full max-w-sm bg-gradient-to-b from-orange-500 to-orange-600 rounded-b-xl p-6 shadow-lg">
        

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-4">
          <Input label="CPF" name="cpf" value={form.cpf} onChange={handleChange} placeholder="000.000.000-00" />
          <Input label="SENHA" name="password" value={form.password} onChange={handleChange} type="password" />

          {error && <div className="text-red-300 text-sm">{error}</div>}

          <div className='flex justify-center'>
            <button
              type="submit" 
              disabled={loading}
              className="mt-2 bg-gray-900 text-white/90 py-2 rounded-md hover:text-white/70 w-10/12">
              {loading ? 'Acessando...' : 'Acesse agora'}
            </button>
          </div>

          <a className="text-center text-xs text-orange-100 mt-2" href="#">Esqueci meu login ou senha</a>
        </form>
      </div>
    </div>
  )
}
