<?php

namespace App\Http\Controllers\Tabulator;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Enums\UserRoleEnum;
use Illuminate\Support\Facades\Hash;

class TabulatorAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid username or password.',
            ], 401);
        }

        if ($user->role !== UserRoleEnum::TABULATOR->value) {
            return response()->json([
                'success' => false,
                'message' => 'You are not authorized as a Tabulator.',
            ], 403);
        }

        $token = $user->createToken('tabulator-token')->plainTextToken;
        

        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'role' => $user->role,
            ],
            'token' => $token
        ]);
    }
}
