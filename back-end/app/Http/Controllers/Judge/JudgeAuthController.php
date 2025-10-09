<?php

namespace App\Http\Controllers\Judge;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Admin\Judge;

class JudgeAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'judge_code' => 'required|string',
        ]);

        $judge = Judge::where('judge_code', $request->judge_code)->first();

        if (!$judge) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid judge code.'
            ], 401);
        }

        return response()->json([
            'success' => true,
            'judge' => $judge,
        ]);
    }
}
