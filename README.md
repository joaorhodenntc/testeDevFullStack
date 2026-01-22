# Teste Técnico Full Stack

<img width="600" height="400" alt="senac-learning" src="https://github.com/user-attachments/assets/cfc3c50e-4eeb-4702-be10-bfcceb25edcd" />


Projeto do teste técnico — frontend em React (Vite + Tailwind) e backend em Laravel com SQLite.

Objetivo: página de login + página para gerenciar usuários com níveis (Admin / Moderador / Leitor).

Resumo rápido

- Frontend: React (Vite + Tailwind) — roda em http://localhost:5173
- Backend: Laravel + SQLite — roda em http://localhost:8000
- Autenticação: Laravel Sanctum (token API)

Pré-requisitos

- Docker (Docker Desktop ou engine) instalado

Como rodar - Passo a passo (Docker)

1. Ajuste rápido (recomendado)

- Antes de subir os containers, abra `backend/.env` e confirme a configuração do database:

  DB_CONNECTION=sqlite
  DB_DATABASE=/var/www/backend/database/database.sqlite

2. Subir os containers

- Na raiz do projeto rode:

  docker compose up --build -d

Fluxos principais / testes rápidos

- Login (via frontend)

  - Use CPF: '12345678901' e senha: 'senha123' (Usuário de teste admin)
  - Após login, o token é salvo no localStorage e o app redireciona para `/users`.

- API (Postman / curl)

  1. Fazer login para obter token:
     POST http://127.0.0.1:8000/api/login
     Body (JSON): { "cpf":"12345678901", "password":"senha123" }

  2. Criar usuário (somente Admin/Moderador):
     POST http://127.0.0.1:8000/api/users
     Headers: Authorization: Bearer <TOKEN>, Content-Type: application/json
     Body: { "name":"Jonas", "email":"jonas@senacrs.com.br", "cpf":"13122233345", "password":"senha123", "role":2 }

Regras de permissão (implementadas)

- Admin (role = 1): visualizar, editar e excluir outros usuários.
- Moderador (role = 2): visualizar e editar outros usuários (não excluir).
- Leitor (role = 3): visualizar apenas.

Observações de implementação

- Backend: controllers em `app/Http/Controllers/API/`. Model `User` em `app/Models/User.php`.
- Frontend: páginas em `frontend/src/pages/` — `Login.jsx` e `Users.jsx`. Componente de input reutilizável em `frontend/src/components/Input.jsx`.
- A autenticação usa tokens via Sanctum (plainTextToken). Frontend envia Authorization: Bearer <token>.
