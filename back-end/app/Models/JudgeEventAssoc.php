<?php

namespace App\Models;

use App\Models\Admin\Event;
use App\Models\Admin\Judge;
use Illuminate\Database\Eloquent\Model;

class JudgeEventAssoc extends Model
{
    protected $fillable = [
        'judge_id',
        'event_id',
        'submitted',
        'team_scores',
    ];

    protected $casts = [
        'submitted' => 'boolean',
        'team_scores' => 'array', // automatically decode/encode JSON
    ];

    public function judge()
    {
        return $this->belongsTo(Judge::class);
    }

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

}
