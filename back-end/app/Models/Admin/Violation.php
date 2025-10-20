<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Violation extends Model
{
    use HasFactory;

    protected $table = 'violations';

    protected $fillable = [
        'event_id',
        'name',
        'description',
        'deduction',
    ];

    protected $casts = [
        'deduction' => 'integer',
    ];

    public function event()
    {
        return $this->belongsTo(\App\Models\Admin\Event::class, 'event_id');
    }
}
