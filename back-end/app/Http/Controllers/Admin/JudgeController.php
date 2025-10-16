<?php

namespace App\Http\Controllers\Admin;

use App\Models\Admin\Judge;
use App\Models\JudgeEventAssoc;
use App\Http\Controllers\Controller;
use App\Models\Admin\Event;
use Illuminate\Http\Request;

class JudgeController extends Controller
{
    public function index()
    {
        $judges = Judge::all()->map(function ($judge) {

            $events_of_judge  = JudgeEventAssoc::where('judge_id', $judge->id)->get();

            return [
                'id' => $judge->id,
                'name' => $judge->name,
                'judge_code' => $judge->judge_code,
                'event_ids' => $events_of_judge->map(fn($assoc) => $assoc->event_id)
            ];
        });

        return response()->json($judges);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'event_ids' => 'required|array|min:1',
            'event_ids.*' => 'integer'
        ]);

        $judge = Judge::create([
            'name' => $validated['name'],
            'judge_code' => Judge::generateJudgeCode(),
        ]);

        foreach ($validated['event_ids'] as $eventId) {
            JudgeEventAssoc::create([
                'judge_id' => $judge->id, 
                'event_id' => $eventId,
                'submitted' => false,
                'team_scores' => null,
            ]);
        }

        // 3️⃣ Return a JSON response
        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $validated['event_ids'],
        ], 201);
    }

    public function update(Request $request, Judge $judge)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'event_ids' => 'array|min:0',
            'event_ids.*' => 'integer'
        ]);

        // 1️⃣ Update judge name
        $judge->update(['name' => $validated['name']]);

        // 2️⃣ Get currently linked event IDs
        $previousEventIds = JudgeEventAssoc::where('judge_id', $judge->id)
            ->pluck('event_id')
            ->toArray();

        // 3️⃣ Find differences
        $newEventIds = $validated['event_ids'];

        $toAdd = array_diff($newEventIds, $previousEventIds);     // new events
        $toRemove = array_diff($previousEventIds, $newEventIds);  // removed events

        // 4️⃣ Add new event associations
        foreach ($toAdd as $eventId) {
            JudgeEventAssoc::create([
                'judge_id' => $judge->id,
                'event_id' => $eventId,
                'submitted' => false,
                'team_scores' => null,
            ]);
        }

        // 5️⃣ Remove unselected events
        JudgeEventAssoc::where('judge_id', $judge->id)
            ->whereIn('event_id', $toRemove)
            ->delete();

        // 6️⃣ Return updated data
        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $newEventIds,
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

    public function getEvents(Judge $judge)
    {
        $events = JudgeEventAssoc::with('event')->where('judge_id', $judge->id)->get();

        return response()->json($events);
    }

    public function finalizeEvent(Request $request){
        $validated = $request->validate([
            'judge_id' => 'required|string',
            'event_id' => 'required|string',
            'team_scores' => 'required|array'
        ]);


        $judgeEventAssoc = JudgeEventAssoc::where('event_id', $validated['event_id'])->where('judge_id', $validated['judge_id'])->first();

        if($judgeEventAssoc->submitted) return response()->json([
            'message' => 'Already submitted'
        ]);

        if(!$judgeEventAssoc){
            return response()->json(
                [
                    'success' => false,
                    'message' => 'Cannot find Event or Judge'
                ]
                );
        }

        $judgeEventAssoc->submitted = true;
        $judgeEventAssoc->team_scores = $validated['team_scores'];
        $judgeEventAssoc->save();

        return response()->json([
            'success' => true,
            'message' => 'Scores are now submitted!',
            'data' => $judgeEventAssoc
        ]);


    }

    // May not work!
    public function show(Judge $judge)
    {
        return response()->json([
            'id' => $judge->id,
            'name' => $judge->name,
            'judge_code' => $judge->judge_code,
            'event_ids' => $judge->event_ids ?? [],
        ]);
    }

    public function getEventScore(Request $request){
        $validated = $request->validate([
            'judge_id' => 'required|string',
            'event_id' => 'required|string'
        ]);

        $score = JudgeEventAssoc::where('judge_id', $validated['judge_id'])->where('event_id', $validated['event_id'])->first();

        return response()->json($score);
    }

    public function getJudgedEvent(Judge $judge){
        //retrieves all events that a judge has already submitted their scores to
        $judgedEvents = JudgeEventAssoc::where('judge_id', $judge->id)->where('submitted', true)->get();

        if(!$judgedEvents) return response()->json([]);
        
        return response()->json($judgedEvents);
    }
}
