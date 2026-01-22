import React, { useEffect, useState } from 'react'
import Input from '../components/Input'

const ROLE_LABEL = {
  1: 'Administrador',
  2: 'Moderador',
  3: 'Leitor',
}

export default function Users() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ name: '', email: '', cpf: '', password: '', role: '3' })
  const [loading, setLoading] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const role = Number(localStorage.getItem('role') || 3)
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    const res = await fetch('http://127.0.0.1:8000/api/users', {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    setUsers(data)
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('http://127.0.0.1:8000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      setForm({ name: '', email: '', cpf: '', password: '', role: '3' })
      setShowForm(false)
      fetchUsers()
    } else {
      alert('Erro ao criar usuário')
    }
    setLoading(false)
  }

  async function handleDelete(id) {
    if (!confirm('Tem certeza?')) return
    const res = await fetch(`http://127.0.0.1:8000/api/users/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) fetchUsers()
    else alert('Erro ao excluir')
  }

  function handleView(user) {
    alert(`Usuário:\nNome: ${user.name}\nEmail: ${user.email}\nCPF: ${user.cpf}\nNível: ${ROLE_LABEL[user.role]}`)
    setOpenId(null)
  }

  async function handleEdit(user) {
    if (![1,2].includes(role)) return
    const newName = prompt('Novo nome', user.name)
    if (newName === null) return
    const payload = { name: newName }
    const res = await fetch(`http://127.0.0.1:8000/api/users/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    })
    if (res.ok) fetchUsers()
    else alert('Erro ao editar')
    setOpenId(null)
  }

  function toggleOpen(id) {
    setOpenId(openId === id ? null : id)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen flex flex-col items-center pt-10">
      <div className="w-full max-w-3xl relative">
        <img src="assets/senac-learning.png" width={200} alt="senac learning" className="mx-auto" />
        <button
          onClick={handleLogout}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-600 text-white px-3 py-2 rounded flex items-center gap-2"
          aria-label="Sair"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 12H9.75m0 0l3.75-3.75M9.75 12l3.75 3.75" />
          </svg>
          <span>Sair</span>
        </button>
      </div>
      <div className="w-full max-w-3xl mt-6">
        {role <= 2 && (
          <div className="mb-6">
            {!showForm ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="bg-orange-500 text-white px-4 py-2 rounded"
                >
                  Criar usuário
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mb-6 bg-white/5 p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Nome" name="name" value={form.name} onChange={handleChange} />
                  <Input label="Email" name="email" value={form.email} onChange={handleChange} />
                  <Input label="CPF" name="cpf" value={form.cpf} onChange={handleChange} />
                  <Input label="Senha" name="password" type="password" value={form.password} onChange={handleChange} />
                  <div className="col-span-2">
                    <label className="text-sm text-gray-300">Nível</label>
                    <select name="role" value={form.role} onChange={handleChange} className="w-full mt-1 p-2 rounded bg-gray-800">
                      <option value="1">Administrador</option>
                      <option value="2">Moderador</option>
                      <option value="3">Leitor</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="bg-orange-500 text-white px-4 py-2 rounded" disabled={loading}>
                    {loading ? 'Salvando...' : 'Salvar'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 text-white px-4 py-2 rounded">
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="space-y-4">
          {users.map(u => (
            <div key={u.id} className="flex items-center justify-between bg-[#faffff] p-4 rounded-lg relative">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-[#212529] font-bold">{u.name?.charAt(0)}</div>
                <div className='text-[#212529]'>
                  <div className="text-sm">{u.email}</div>
                  <div className="text-lg">{u.name}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-sm text-gray-500 mr-4">{ROLE_LABEL[u.role]}</div>

                <div className="relative">
                  <button
                    onClick={() => toggleOpen(u.id)}
                    className="bg-gray-700 text-white px-3 py-1 rounded flex items-center gap-2"
                    aria-haspopup="true"
                    aria-expanded={openId === u.id}
                  >
                    <span>Ações</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                    </svg>
                  </button>

                  {openId === u.id && (
                    <div className="absolute right-0 mt-2 w-40 bg-gray-700 backdrop-blur-sm rounded shadow z-10 py-2">
                      <button
                        onClick={() => handleView(u)}
                        className="block w-full text-left px-3 py-2 text-sm text-gray-100 hover:bg-gray-600"
                      >
                        Visualizar
                      </button>

                      <button
                        onClick={() => handleEdit(u)}
                        className={
                          `block w-full text-left px-3 py-2 text-sm ${[1,2].includes(role) ? 'text-gray-100 hover:bg-gray-600' : 'text-gray-400 bg-transparent cursor-not-allowed'}`
                        }
                        aria-disabled={![1,2].includes(role)}
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => (role === 1 ? handleDelete(u.id) : null)}
                        className={
                          `block w-full text-left px-3 py-2 text-sm ${role === 1 ? 'text-red-100 hover:bg-red-600' : 'text-gray-400 bg-transparent cursor-not-allowed'}`
                        }
                        aria-disabled={role !== 1}
                      >
                        Excluir
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
