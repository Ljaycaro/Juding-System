<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Violation extends Model
{
    use HasFactory;

    protected $table = 'violations';

    protected $fillable = [
        'team_id',
        'event_id',
        'name',
        'description',
        'deduction',
    ];

    protected $casts = [
        'deduction' => 'integer',
    ];

    public function team()
    {
        return $this->belongsTo(\App\Models\Admin\Team::class, 'team_id');
    }

    public function event()
    {
        return $this->belongsTo(\App\Models\Admin\Event::class, 'event_id');
    }
}
