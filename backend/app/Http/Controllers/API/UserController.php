<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        return User::orderBy('name')->get();
    }

    public function store(Request $request)
    {
        $auth = $request->user();
        if (! in_array($auth->role, [1, 2])) {
            return response()->json(['message' => 'Sem permissão'], 403);
        }

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'cpf' => 'required|string|unique:users,cpf',
            'password' => 'required|string|min:6',
            'role' => 'required|integer|in:1,2,3',
        ]);

        $data['password'] = Hash::make($data['password']);

        $user = User::create($data);

        return response()->json($user, 201);
    }

    public function update(Request $request, $id)
    {
        $auth = $request->user();
        if (! in_array($auth->role, [1, 2])) {
            return response()->json(['message' => 'Sem permissão'], 403);
        }

        $user = User::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'cpf' => 'sometimes|string|unique:users,cpf,' . $user->id,
            'password' => 'sometimes|string|min:6',
            'role' => 'sometimes|integer|in:1,2,3',
        ]);

        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        $user->update($data);

        return response()->json($user);
    }

    public function destroy(Request $request, $id)
    {
        $auth = $request->user();
        if ($auth->role !== 1) {
            return response()->json(['message' => 'Sem permissão'], 403);
        }

        $user = User::findOrFail($id);

        $user->delete();

        return response()->json(null, 204);
    }
}
