<?php

namespace Database\Seeders;

use App\Enums\UserRoleEnum;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'username' => 'ehibe',
            'password' => Hash::make('123'),
            'role' => UserRoleEnum::ADMIN->value, 
        ]);
    }
}
