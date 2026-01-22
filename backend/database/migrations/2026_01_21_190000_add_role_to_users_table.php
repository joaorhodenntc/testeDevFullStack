<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->tinyInteger('role')->default(3)->after('cpf')->comment('1=admin,2=moderador,3=leitor');
        });

        if (app()->runningInConsole()) {
            \Illuminate\Support\Facades\DB::table('users')->whereNull('role')->update(['role' => 1]);
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('role');
        });
    }
};
