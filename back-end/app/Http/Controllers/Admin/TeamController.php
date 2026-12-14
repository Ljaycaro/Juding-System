<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Admin\Team;

class TeamController extends Controller
{
    public function index()
    {
        return response()->json(Team::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:teams,name',
        ]);

        $team = Team::create(['name' => $request->name]);
        return response()->json($team, 201);
    }

    public function show($id)
    {
        $team = Team::findOrFail($id);
        return response()->json($team);
    }

    public function update(Request $request, $id)
    {
        $team = Team::findOrFail($id);
        $request->validate([
            'name' => 'required|string|unique:teams,name,' . $team->id,
        ]);

        $team->update(['name' => $request->name]);
        return response()->json($team);
    }

    public function destroy($id)
    {
        $team = Team::findOrFail($id);
        $team->delete();

        return response()->json(['message' => 'Team deleted successfully', 'status' => 'success']);
    }

    public function count()
    {
        return response()->json(['count' => Team::count()]);
    }
}