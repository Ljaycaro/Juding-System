<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin\Violation;
use App\Models\Admin\Event;
use Illuminate\Http\Request;

class ViolationController extends Controller
{
    public function index()
    {
        $violations = Violation::with(['event', 'team'])->get()->map(function ($v) {
            return [
                'id' => $v->id,
                'violationName' => $v->name,
                'description' => $v->description,
                'deduction' => $v->deduction,
                'category' => $v->category,
                'event_id' => $v->event_id,
                'eventName' => $v->event ? $v->event->event_name : null,
                'team_id' => $v->team_id,
                'team_name' => $v->team ? ($v->team->name ?? null) : null,
                'created_at' => $v->created_at,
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
            'team_id' => 'nullable|integer|exists:teams,id',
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
            'team_id' => $request->input('team_id'),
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
            'team_id' => $violation->team_id,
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
            'team_id' => $violation->team_id,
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
            'team_id' => 'nullable|integer|exists:teams,id',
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
            'team_id' => $request->input('team_id'),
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
            'team_id' => $violation->team_id,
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
}
