<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Usuário administrador
        User::updateOrCreate([
            'cpf' => '12345678901',
        ], [
            'name' => 'João Victor',
            'email' => 'joao@senacrs.com.br',
            'password' => bcrypt('senha123'),
            'role' => 1,
        ]);

        // Usuário comum
        User::firstOrCreate([
            'cpf' => '22233344455',
        ], [
            'name' => 'Pedro Soares',
            'email' => 'pedro@senacrs.com.br',
            'password' => bcrypt('senha123'),
            'role' => 3,
        ]);
    }
}
