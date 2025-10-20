<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AppliedViolation extends Model
{
    use HasFactory;

    protected $table = 'applied_violations';

    protected $fillable = [
        'event_id',
        'team_id',
        'violation_id',
    ];


    public function event()
    {
        return $this->belongsTo(\App\Models\Admin\Event::class, 'event_id');
    }

    public function team()
    {
        return $this->belongsTo(\App\Models\Admin\Team::class, 'team_id');
    }

    public function violation()
    {
        return $this->belongsTo(\App\Models\Admin\Violation::class, 'violation_id');
    }
}
