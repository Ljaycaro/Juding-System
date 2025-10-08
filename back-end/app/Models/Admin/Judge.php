<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Judge extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'judge_code',
        'event_ids',
    ];

    protected $casts = [
        'event_ids' => 'array', 
    ];

    public static function generateJudgeCode()
    {
        do {
            $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        } while (self::where('judge_code', $code)->exists());

        return $code;
    }
}
