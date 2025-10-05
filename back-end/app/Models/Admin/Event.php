<?php

namespace App\Models\Admin;

use App\Models\Admin\Criteria;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'event_name',
        'event_type',
        'event_level',
        'criteria',
    ];

    protected $casts = [
        'criteria' => 'array',
    ];

    public function criteria()
    {
        return $this->hasMany(Criteria::class);
    }
}
