<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin\Event;
use App\Models\Admin\Criteria;
use App\Models\JudgeEventAssoc;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index()
    {
        $events = Event::with('criteria')->get();
        return response()->json($events);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'event_name' => 'required|string|max:255',
            'event_type' => 'required|string|max:255',
            'event_level' => 'required|string|max:50',
            'criteria' => 'required|array|min:1',
            'criteria.*.name' => 'required|string',
            'criteria.*.percentage' => 'required|numeric|min:0|max:100',
            'criteria.*.description' => 'nullable|string',
        ]);

        $event = Event::create([
            'event_name' => $validated['event_name'],
            'event_type' => $validated['event_type'],
            'event_level' => $validated['event_level'],
        ]);

        foreach ($validated['criteria'] as $c) {
            $event->criteria()->create([
                'name' => $c['name'],
                'percentage' => $c['percentage'],
                'description' => $c['description'] ?? null,
            ]);
        }

        return response()->json($event->load('criteria'), 201);
    }

    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'event_name' => 'required|string|max:255',
            'event_type' => 'required|string|max:255',
            'event_level' => 'required|string|max:50',
            'criteria' => 'required|array|min:1',
            'criteria.*.name' => 'required|string',
            'criteria.*.percentage' => 'required|numeric|min:0|max:100',
            'criteria.*.description' => 'nullable|string',
        ]);

        $event->update([
            'event_name' => $validated['event_name'],
            'event_type' => $validated['event_type'],
            'event_level' => $validated['event_level'],
        ]);

        $event->criteria()->delete();

        foreach ($validated['criteria'] as $c) {
            $event->criteria()->create([
                'name' => $c['name'],
                'percentage' => $c['percentage'],
                'description' => $c['description'] ?? null,
            ]);
        }

        return response()->json($event->load('criteria'));
    }

    public function destroy(Event $event)
    {
        $event->delete(); 
        return response()->json(['message' => 'Event deleted successfully']);
    }

    public function count()
    {
        return response()->json(['count' => Event::count()]);
    }

    public function show(Event $event)
    {
        return response()->json($event->load('criteria'));
    }

    public function getEventCriteria(Event $event)
    {
        return response()->json($event->criteria()->get());
    }

    public function getEventJudges(Event $event){


        $judge_event_assoc = JudgeEventAssoc::with('judge')->where('event_id', $event->id)->get();

        //if(!$judge_event_assoc->empty()) return response()->json([]);


        $judges = $judge_event_assoc->map(function ($assoc) {
            return $assoc->judge;
        });

        return response()->json($judges);
    }
}
