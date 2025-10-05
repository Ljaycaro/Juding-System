<?php

namespace App\Models\Admin;

use App\Models\Admin\Event;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Criteria extends Model
{
    use HasFactory;

    protected $fillable = [
        'event_id',
        'name',
        'percentage',
        'description',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
