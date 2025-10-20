<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin\Violation;
use App\Models\Admin\Event;
use App\Models\AppliedViolation;
use Illuminate\Http\Request;

class ViolationController extends Controller
{
    public function index()
    {
        $violations = Violation::get()->map(function ($v) {
            return [
                'id' => $v->id,
                'violationName' => $v->name,
                'description' => $v->description,
                'deduction' => $v->deduction,  
                'category' => $v->category,
                'event_id' => $v->event_id,
                'eventName' => $v->event ? $v->event->event_name : null,
                'created_at' => $v->created_at,
                'updated_at' => $v->updated_at
            ];
        });

        return response()->json($violations);
    }

    public function store(Request $request)
    {
        $request->validate([
            'violationName' => 'required|string|max:255',
            'description' => 'nullable|string',
            'deduction' => 'required|integer|min:0',
            'category' => 'nullable|string|max:255',
            'event_id' => 'nullable|integer|exists:events,id',
            'eventName' => 'nullable|string',
        ]);

        $eventId = $request->input('event_id');
        $eventName = $request->input('eventName');

        if (!$eventId && $eventName) {
            $event = Event::where('event_name', $eventName)->first();
            if (!$event) {
                return response()->json(['message' => 'Event not found for given eventName.'], 422);
            }
            $eventId = $event->id;
        }

        $violation = Violation::create([
            'event_id' => $eventId,
            'name' => $request->input('violationName'),
            'description' => $request->input('description'),
            'deduction' => $request->input('deduction'),
            'category' => $request->input('category'),
        ]);

        return response()->json([
            'id' => $violation->id,
            'violationName' => $violation->name,
            'description' => $violation->description,
            'deduction' => $violation->deduction,
            'category' => $violation->category,
            'event_id' => $violation->event_id,
            'eventName' => $violation->event ? $violation->event->event_name : ($eventName ?? null),
        ], 201);
    }

    public function show(Violation $violation)
    {
        return response()->json([
            'id' => $violation->id,
            'violationName' => $violation->name,
            'description' => $violation->description,
            'deduction' => $violation->deduction,
            'category' => $violation->category,
            'event_id' => $violation->event_id,
            'eventName' => $violation->event ? $violation->event->event_name : null,
        ]);
    }

    public function update(Request $request, Violation $violation)
    {
        $request->validate([
            'violationName' => 'required|string|max:255',
            'description' => 'nullable|string',
            'deduction' => 'required|integer|min:0',
            'category' => 'nullable|string|max:255',
            'event_id' => 'nullable|integer|exists:events,id',
            'eventName' => 'nullable|string',
        ]);

        $eventId = $request->input('event_id');
        $eventName = $request->input('eventName');

        if (!$eventId && $eventName) {
            $event = Event::where('event_name', $eventName)->first();
            if (!$event) {
                return response()->json(['message' => 'Event not found for given eventName.'], 422);
            }
            $eventId = $event->id;
        }

        $violation->update([
            'event_id' => $eventId,
            'name' => $request->input('violationName'),
            'description' => $request->input('description'),
            'deduction' => $request->input('deduction'),
            'category' => $request->input('category'),
        ]);

        return response()->json([
            'id' => $violation->id,
            'violationName' => $violation->name,
            'description' => $violation->description,
            'deduction' => $violation->deduction,
            'category' => $violation->category,
            'event_id' => $violation->event_id,
            'eventName' => $violation->event ? $violation->event->event_name : ($eventName ?? null),
        ]);
    }

    public function destroy(Violation $violation)
    {
        $violation->delete();
        return response()->json(['message' => 'Violation deleted successfully']);
    }

    public function count()
    {
        return response()->json(['count' => Violation::count()]);
    }

    public function getViolationsOfEvent(Event $event){

        $team_violation = AppliedViolation::with('violation')->where('event_id', $event->id)->get();

        return response()->json($team_violation);
    }

    public function getTeamDeductions(Event $event){
        $team_violation = AppliedViolation::with('violation')->where('event_id', $event->id)->get();
        //work on this tomorrow
        return response()->json($team_violation);
    }

    public function assignViolationToTeam(Request $request)
    {
        $request->validate([
            'team_id' => 'required|integer|exists:teams,id',
            'event_id' => 'required|integer|exists:events,id',
            'violations' => 'required|array|min:1',
            'violations.*.violation_id' => 'required|integer|exists:violations,id',
        ],[  //Courtesy of my Best Friend, ChatGPT
            'team_id.required' => 'Team ID is required.',
            'team_id.exists' => 'The specified team does not exist.',
            'event_id.required' => 'Event ID is required.',
            'event_id.exists' => 'The specified event does not exist.',
            'violations.required' => 'At least one violation must be provided.',
            'violations.array' => 'Violations must be sent as an array.',
            'violations.min' => 'You must provide at least one violation.',
            'violations.*.violation_id.required' => 'Each violation entry must include a violation_id.',
            'violations.*.violation_id.exists' => 'One or more specified violations do not exist.',
        ]);

        $teamId = $request->team_id;
        $eventId = $request->event_id;
        $violations = $request->violations;

        $created = [];
        $skipped = [];

        foreach ($violations as $violation) {
            $exists = AppliedViolation::where('team_id', $teamId)
                ->where('event_id', $eventId)
                ->where('violation_id', $violation['violation_id'])
                ->exists();

            if ($exists) {
                $skipped[] = $violation['violation_id'];
                continue;
            }

            $created[] = AppliedViolation::create([
                'team_id' => $teamId,
                'event_id' => $eventId,
                'violation_id' => $violation['violation_id'],
            ]);
        }

        return response()->json($created);
    }

}
