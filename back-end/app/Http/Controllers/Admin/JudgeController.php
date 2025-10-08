<?php

namespace App\Http\Controllers\Admin;

use App\Models\Admin\Judge;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class JudgeController extends Controller
{
    public function index()
    {
        $judges = Judge::all()->map(function ($judge) {
            return [
                'id' => $judge->id,
                'name' => $judge->name,
                'judge_code' => $judge->judge_code,
                'event_ids' => $judge->event_ids ?? [], 
            ];
        });

        return response()->json($judges);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'event_ids' => 'required|array|min:1',
            'event_ids.*' => 'string'
        ]);

        $judge = Judge::create([
            'name' => $validated['name'],
            'event_ids' => $validated['event_ids'],
            'judge_code' => Judge::generateJudgeCode(),
        ]);

        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $judge->event_ids ?? [],
        ], 201);
    }

    public function update(Request $request, Judge $judge)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'event_ids' => 'required|array|min:1',
            'event_ids.*' => 'string'
        ]);

        $judge->update([
            'name' => $validated['name'],
            'event_ids' => $validated['event_ids'],
        ]);

        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $judge->event_ids ?? [],
        ]);
    }

    public function destroy(Judge $judge)
    {
        $judge->delete();
        return response()->json(['message' => 'Judge deleted successfully']);
    }

    public function count()
    {
        return response()->json(['count' => Judge::count()]);
    }

    public function show(Judge $judge)
    {
        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $judge->event_ids ?? [],
        ]);
    }
}
